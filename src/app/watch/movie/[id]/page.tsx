import clsx from 'clsx';
import { notFound } from 'next/navigation';

import { MediaRow } from '@/components/media/media-row';
import { WatchHero } from '@/components/player/watch-hero';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';
import { handleTmdbPageError } from '@/lib/tmdb/page-error';
import { getMediaDetails } from '@/lib/tmdb/queries';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
	const id = Number((await params).id);
	if (!Number.isInteger(id)) notFound();
	const media = (await getMediaDetails('movie', id).catch(handleTmdbPageError)).media;
	if (!media) notFound();
	const t = await getServerTranslation();
	return { title: t(translation.Player.WatchTitle, { title: media.title }) };
}

export default async function WatchMoviePage({
	params
}: Readonly<{ params: Promise<{ id: string }> }>) {
	const id = Number((await params).id);
	const t = await getServerTranslation();
	if (!Number.isInteger(id)) notFound();
	const { media, recommendations } = await getMediaDetails('movie', id).catch(handleTmdbPageError);
	if (!media) notFound();

	return (
		<div className={clsx('min-h-dvh bg-player px-[clamp(1rem,4vw,4rem)] pb-10')}>
			<div className={clsx('mx-auto max-w-5xl')}>
				<WatchHero
					media={media}
					backHref={`/movie/${id}`}
					backLabel={t(translation.Common.BackToDetails)}
				/>
				<div className={clsx('border-b border-white/10 pb-6')}>
					<h1 className={clsx('text-xl font-bold text-white sm:text-2xl')}>{media.title}</h1>
				</div>
				<div className={clsx('pt-10')}>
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
