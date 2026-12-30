import clsx from 'clsx';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { AnimeEpisodes } from '@/components/details/anime-episodes';
import { MediaRow } from '@/components/media/media-row';
import { WatchHero } from '@/components/player/watch-hero';
import { WatchPosition } from '@/components/player/watch-position';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';
import { getAnimeDetails } from '@/lib/anilist/queries';

export const dynamic = 'force-dynamic';

const loadAnime = cache(getAnimeDetails);

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
	const id = Number((await params).id);
	if (!Number.isInteger(id)) notFound();
	const media = (await loadAnime(id))?.media;
	if (!media) notFound();
	const t = await getServerTranslation();
	return { title: t(translation.Player.WatchTitle, { title: media.title }) };
}

export default async function WatchAnimePage({
	params
}: Readonly<{
	params: Promise<{ id: string; episode?: string[] }>;
}>) {
	const values = await params;
	const t = await getServerTranslation();
	const id = Number(values.id);
	const episode = Number(values.episode?.[0] ?? 1);
	if (
		!Number.isInteger(id) ||
		!Number.isInteger(episode) ||
		episode < 1 ||
		(values.episode?.length ?? 0) > 1
	)
		notFound();
	const anime = await loadAnime(id);
	if (!anime) notFound();

	return (
		<div className={clsx('min-h-dvh bg-player px-[clamp(1rem,4vw,4rem)] pb-10')}>
			<div className={clsx('mx-auto max-w-5xl')}>
				<WatchHero
					media={anime.media}
					episode={anime.media.animeFormat === 'movie' ? undefined : episode}
					backHref={`/anime/${id}`}
					backLabel={t(translation.Common.BackToDetails)}
				/>
				<div className={clsx('border-b border-white/10 pb-6')}>
					<h1 className={clsx('text-xl font-bold text-white sm:text-2xl')}>{anime.media.title}</h1>
					{anime.media.animeFormat === 'series' && <WatchPosition />}
				</div>
				{anime.media.animeFormat === 'series' && (
					<div className="pt-10">
						<AnimeEpisodes mediaId={id} total={anime.raw.number_of_episodes} />
					</div>
				)}
				<div className={clsx('pt-10')}>
					<MediaRow
						title={t(translation.Details.MoreLikeThis)}
						eyebrow={t(translation.Details.KeepExploring)}
						items={anime.recommendations}
						gutter={false}
					/>
				</div>
			</div>
		</div>
	);
}
