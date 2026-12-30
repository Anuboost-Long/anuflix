import clsx from 'clsx';
import { notFound } from 'next/navigation';

import { EpisodeBrowser } from '@/components/details/episode-browser';
import { MediaRow } from '@/components/media/media-row';
import { WatchHero } from '@/components/player/watch-hero';
import { WatchPosition } from '@/components/player/watch-position';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';
import { episodeListPath } from '@/lib/tmdb/episodes';
import { handleTmdbPageError } from '@/lib/tmdb/page-error';
import { getMediaDetails, getSeason } from '@/lib/tmdb/queries';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
	const id = Number((await params).id);
	if (!Number.isInteger(id)) notFound();
	const media = (await getMediaDetails('tv', id).catch(handleTmdbPageError)).media;
	if (!media) notFound();
	const t = await getServerTranslation();
	return { title: t(translation.Player.WatchTitle, { title: media.title }) };
}

export default async function WatchEpisodePage({
	params
}: Readonly<{ params: Promise<{ id: string; season: string; episode: string }> }>) {
	const values = await params;
	const t = await getServerTranslation();
	const id = Number(values.id);
	const seasonNumber = Number(values.season);
	const episodeNumber = Number(values.episode);
	if (![id, seasonNumber, episodeNumber].every(Number.isInteger)) notFound();
	const [{ media, raw, recommendations }, season] = await Promise.all([
		getMediaDetails('tv', id),
		getSeason(id, seasonNumber)
	]).catch(handleTmdbPageError);
	const hasEpisode = season.episodes.some((item) => item.episode_number === episodeNumber);
	const seasons = raw.seasons?.filter(({ season_number }) => season_number > 0) ?? [];
	const seasonSummary = seasons.find(({ season_number }) => season_number === seasonNumber);
	if (!media || !hasEpisode || !seasonSummary) notFound();

	return (
		<div className={clsx('min-h-dvh bg-player px-[clamp(1rem,4vw,4rem)] pb-10')}>
			<div className={clsx('mx-auto max-w-5xl')}>
				<WatchHero
					media={media}
					season={seasonNumber}
					episode={episodeNumber}
					backHref={episodeListPath(id, seasonNumber, episodeNumber)}
					backLabel={t(translation.Common.BackToEpisodes)}
				/>
				<div className={clsx('border-b border-white/10 pb-6')}>
					<h1 className={clsx('text-xl font-bold text-white sm:text-2xl')}>{media.title}</h1>
					<WatchPosition />
				</div>
				<div className={clsx('pt-10')}>
					<EpisodeBrowser
						mediaId={id}
						seasons={seasons}
						initialPage={{
							season: seasonSummary,
							episodes: season.episodes,
							page: 1,
							totalPages: 1
						}}
					/>
				</div>
				<div className={clsx('pt-12')}>
					<MediaRow
						title={t(translation.Details.MoreLikeThis)}
						eyebrow={t(translation.Details.KeepExploring)}
						items={recommendations}
						gutter={false}
					/>
				</div>
			</div>
		</div>
	);
}
