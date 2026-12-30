'use client';

import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { handleServeGetEpisodePage } from '@/api/services/tv/serve-action';
import { SeasonSelector } from '@/components/details/season-selector';
import { Icon } from '@/components/shared/icon';
import { translation } from '@/constants/translation';
import { useCurrentEpisode } from '@/hooks/use-current-episode';
import { episodePageNumber } from '@/lib/tmdb/episodes';
import { tmdbImage } from '@/lib/tmdb/images';
import type { TmdbEpisodePage, TmdbSeasonSummary } from '@/lib/tmdb/types';

export function EpisodeBrowser({
	mediaId,
	seasons,
	initialPage
}: Readonly<{
	mediaId: number;
	seasons: TmdbSeasonSummary[];
	initialPage: TmdbEpisodePage;
}>) {
	const { t } = useTranslation();
	const searchParams = useSearchParams();
	const [episodePage, setEpisodePage] = useState(initialPage);
	const [selectedSeason, setSelectedSeason] = useState(initialPage.season.season_number);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const currentEpisode = useCurrentEpisode(mediaId);
	const followedEpisode = useRef<typeof currentEpisode>(undefined);
	const request = useRef(0);
	const requested = useRef({ season: initialPage.season.season_number, page: initialPage.page });
	const pages = useRef(
		new Map([[`${initialPage.season.season_number}:${initialPage.page}`, initialPage]])
	);

	function updateUrl(page: TmdbEpisodePage) {
		const url = new URL(window.location.href);
		url.searchParams.set('season', String(page.season.season_number));
		if (page.page > 1) {
			url.searchParams.set('page', String(page.page));
		} else {
			url.searchParams.delete('page');
		}
		window.history.replaceState(
			{ anuflixPlayerReturnPath: window.history.state?.anuflixPlayerReturnPath },
			'',
			`${url.pathname}${url.search}${url.hash}`
		);
	}

	async function showPage(season: number, page: number, { scroll = false, syncUrl = true } = {}) {
		const requestId = ++request.current;
		const key = `${season}:${page}`;
		const cached = pages.current.get(key);
		requested.current = { season, page };
		setSelectedSeason(season);
		setError('');

		if (cached) {
			setLoading(false);
			setEpisodePage(cached);
			if (syncUrl) updateUrl(cached);
			if (scroll) document.getElementById('episodes-title')?.scrollIntoView();
			return;
		}

		setLoading(true);

		try {
			const result = await handleServeGetEpisodePage({ mediaId, season, page });
			if (requestId !== request.current) return;
			requested.current.page = result.page;
			pages.current.set(`${result.season.season_number}:${result.page}`, result);
			setEpisodePage(result);
			if (syncUrl) updateUrl(result);
			if (scroll) document.getElementById('episodes-title')?.scrollIntoView();
		} catch {
			if (requestId === request.current) {
				requested.current = { season: episodePage.season.season_number, page: episodePage.page };
				setSelectedSeason(episodePage.season.season_number);
				setError(t(translation.Player.FailedEpisodes));
			}
		} finally {
			if (requestId === request.current) setLoading(false);
		}
	}

	const isShowing = ({ season, episode }: { season: number; episode: number }) =>
		requested.current.season === season &&
		(requested.current.page === episodePageNumber(episode) ||
			episodePage.episodes.some(
				(item) => item.season_number === season && item.episode_number === episode
			));

	const isKnownSeason = (season: number) =>
		seasons.some(({ season_number }) => season_number === season);

	const followUrl = useEffectEvent(() => {
		const previous = followedEpisode.current;
		followedEpisode.current = currentEpisode;

		const season = Number(searchParams.get('season'));
		if (isKnownSeason(season)) {
			const page = Math.max(1, Number(searchParams.get('page')) || 1);
			if (requested.current.season === season && requested.current.page === page) return;
			void showPage(season, page, { syncUrl: false });
			return;
		}

		if (!currentEpisode || !isKnownSeason(currentEpisode.season) || isShowing(currentEpisode))
			return;
		const browsingElsewhere = previous?.season === currentEpisode.season && !isShowing(previous);
		if (browsingElsewhere) return;
		void showPage(currentEpisode.season, episodePageNumber(currentEpisode.episode), {
			syncUrl: false
		});
	});

	useEffect(() => {
		const timer = setTimeout(() => followUrl());
		return () => clearTimeout(timer);
	}, [currentEpisode?.season, currentEpisode?.episode, searchParams]);

	return (
		<section aria-labelledby="episodes-title">
			<div className="mb-5 flex flex-wrap items-end justify-between gap-3">
				<div>
					<span className="text-[11px] font-semibold tracking-[.16em] text-brand-light uppercase">
						{t(translation.Common.Episodes)}
					</span>
					<h2
						id="episodes-title"
						className="mt-1 scroll-mt-28 text-2xl font-bold tracking-tight text-text-primary"
					>
						{seasons.find(({ season_number }) => season_number === selectedSeason)?.name ??
							t(translation.Common.Season, { number: selectedSeason })}
					</h2>
				</div>
				<SeasonSelector
					mediaId={mediaId}
					seasons={seasons}
					currentSeason={selectedSeason}
					onSelect={(season) => showPage(season, 1)}
					disabled={loading}
				/>
			</div>

			<div
				aria-busy={loading}
				className={clsx(
					'divide-y divide-border border-y border-border transition-opacity',
					loading && 'opacity-70'
				)}
			>
				{episodePage.episodes.map((episode) => {
					const still = tmdbImage.still(episode.still_path ?? undefined);
					const isCurrent =
						currentEpisode?.season === episode.season_number &&
						currentEpisode.episode === episode.episode_number;
					return (
						<Link
							key={episode.id}
							href={`/watch/tv/${mediaId}/${episode.season_number}/${episode.episode_number}`}
							aria-current={isCurrent ? 'true' : undefined}
							className={clsx(
								'enter-item group grid grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-3 px-2 py-3 sm:gap-4 sm:py-4 transition-colors sm:grid-cols-[12rem_1fr_auto] sm:px-3',
								isCurrent
									? 'bg-brand-primary/12 inset-ring-1 inset-ring-brand-light/35 hover:bg-brand-primary/20'
									: 'hover:bg-surface/50'
							)}
						>
							<span className="relative aspect-video overflow-hidden rounded-md bg-surface">
								{still ? (
									<Image
										src={still}
										alt=""
										fill
										sizes="192px"
										className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
									/>
								) : (
									<span className="flex size-full items-center justify-center text-text-muted">
										<Icon name="film" className="size-6" />
									</span>
								)}
							</span>
							<span className="min-w-0">
								<span className="text-xs text-text-secondary">
									{t(translation.Common.Episode, { number: episode.episode_number })}
									{episode.runtime
										? ` · ${t(translation.Common.Minutes, { count: episode.runtime })}`
										: ''}
									{isCurrent ? (
										<span className="font-semibold text-brand-light">
											{' · '}
											{t(translation.Player.Watching)}
										</span>
									) : null}
								</span>
								<strong className="mt-1 block truncate text-sm text-text-primary sm:text-base">
									{episode.name}
								</strong>
								<span className="mt-1 hidden line-clamp-2 text-sm leading-5 text-text-secondary sm:block">
									{episode.overview || t(translation.Details.NoEpisodeDescription)}
								</span>
							</span>
							<span className="flex size-10 items-center justify-center rounded-full border border-border-strong text-brand-light transition-colors group-hover:bg-brand-primary group-hover:text-white">
								<Icon name="play" className="size-4" />
							</span>
						</Link>
					);
				})}
			</div>

			{episodePage.totalPages > 1 ? (
				<nav
					aria-label={t(translation.Details.EpisodePagination)}
					className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-6"
				>
					<button
						type="button"
						disabled={loading || episodePage.page === 1}
						onClick={() => showPage(selectedSeason, episodePage.page - 1, { scroll: true })}
						className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-text-secondary transition-[color,background-color,border-color,translate,scale] duration-200 enabled:hover:border-border-strong enabled:hover:bg-surface enabled:hover:text-text-primary motion-safe:enabled:hover:-translate-x-0.5 disabled:border-transparent disabled:text-text-muted"
					>
						<Icon name="arrow-left" className="size-4" /> {t(translation.Common.Previous)}
					</button>
					<span className="text-sm text-text-muted" aria-current="page">
						{t(translation.Common.PageOf, {
							page: episodePage.page,
							total: episodePage.totalPages
						})}
					</span>
					<button
						type="button"
						disabled={loading || episodePage.page === episodePage.totalPages}
						onClick={() => showPage(selectedSeason, episodePage.page + 1, { scroll: true })}
						className="inline-flex h-11 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-text-secondary transition-[color,background-color,border-color,translate,scale] duration-200 enabled:hover:border-border-strong enabled:hover:bg-surface enabled:hover:text-text-primary motion-safe:enabled:hover:translate-x-0.5 disabled:border-transparent disabled:text-text-muted"
					>
						{t(translation.Common.Next)} <Icon name="arrow-right" className="size-4" />
					</button>
				</nav>
			) : null}
			{error ? (
				<p role="alert" className="mt-4 text-sm text-red-300">
					{error}
				</p>
			) : null}
		</section>
	);
}
