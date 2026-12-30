'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { translation } from '@/constants/translation';
import { useCurrentEpisode, useHighestAnimeEpisode } from '@/hooks/use-current-episode';
import { watchPath } from '@/lib/playback/routes';

const rangeSize = 50;

function episodeRange(episode = 1, end: number) {
	return Math.floor((Math.min(episode, end) - 1) / rangeSize);
}

export function AnimeEpisodes({ mediaId, total }: Readonly<{ mediaId: number; total?: number }>) {
	const current = useCurrentEpisode(mediaId, 'anime');
	const highestWatched = useHighestAnimeEpisode(mediaId);
	const episode = current?.episode;
	const end = Math.max(total ?? 1, highestWatched, episode ?? 1);

	return (
		<EpisodeRange key={episodeRange(episode, end)} mediaId={mediaId} current={episode} end={end} />
	);
}

function EpisodeRange({
	mediaId,
	current,
	end
}: Readonly<{ mediaId: number; current?: number; end: number }>) {
	const { t } = useTranslation();
	const [page, setPage] = useState(episodeRange(current, end));
	const first = Math.min(page, Math.ceil(end / rangeSize) - 1) * rangeSize + 1;
	const last = Math.min(first + rangeSize - 1, end);
	const control = 'min-h-11 rounded-lg px-3 text-sm hover:bg-surface disabled:opacity-40';

	return (
		<section>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-2">
				<h2 className="text-2xl font-bold tracking-tight">{t(translation.Common.Episodes)}</h2>
				{end > rangeSize && (
					<nav
						aria-label={t(translation.Details.EpisodePagination)}
						className="flex items-center gap-2"
					>
						<button
							type="button"
							className={control}
							disabled={first === 1}
							onClick={() => setPage(page - 1)}
						>
							{t(translation.Common.Previous)}
						</button>
						<span className="text-sm tabular-nums text-text-secondary" aria-live="polite">
							{first}–{last}
						</span>
						<button
							type="button"
							className={control}
							disabled={last === end}
							onClick={() => setPage(page + 1)}
						>
							{t(translation.Common.Next)}
						</button>
					</nav>
				)}
			</div>
			<div className="grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] gap-2">
				{Array.from({ length: last - first + 1 }, (_, index) => {
					const number = first + index;
					const watching = number === current;
					return (
						<Link
							key={number}
							href={watchPath({ id: mediaId, mediaType: 'anime' }, 1, number)}
							prefetch={false}
							aria-current={watching ? 'true' : undefined}
							className={clsx(
								'enter-item flex min-h-12 flex-col items-center justify-center rounded-lg text-sm font-semibold transition-colors',
								watching
									? 'bg-brand-primary/12 inset-ring-1 inset-ring-brand-light/35 hover:bg-brand-primary/20'
									: 'bg-surface hover:bg-surface-hover'
							)}
						>
							<span aria-hidden="true">{number}</span>
							<span className="sr-only">{t(translation.Common.Episode, { number })}</span>
							{watching && (
								<span className="text-xs text-brand-light">{t(translation.Player.Watching)}</span>
							)}
						</Link>
					);
				})}
			</div>
		</section>
	);
}
