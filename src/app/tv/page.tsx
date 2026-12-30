import clsx from 'clsx';

import { MediaRow } from '@/components/media/media-row';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';
import { getMediaList } from '@/lib/tmdb/queries';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
	const t = await getServerTranslation();
	return { title: t(translation.Navigation.TvShows) };
}

export default async function TvPage() {
	const t = await getServerTranslation();
	const [popular, airing, today, topRated] = await Promise.all([
		getMediaList('/tv/popular', 'tv'),
		getMediaList('/tv/on_the_air', 'tv'),
		getMediaList('/tv/airing_today', 'tv'),
		getMediaList('/tv/top_rated', 'tv')
	]);
	return (
		<div className={clsx('space-y-9 sm:space-y-12 pb-16 pt-28')}>
			<div className={clsx('px-[clamp(1.25rem,4vw,4.5rem)]')}>
				<span className="page-eyebrow">{t(translation.TvPage.Eyebrow)}</span>
				<h1 className="page-title">{t(translation.Navigation.TvShows)}</h1>
				<p className="mt-3 max-w-xl text-sm leading-6 sm:text-base sm:leading-7 text-text-secondary">
					{t(translation.TvPage.Description)}
				</p>
			</div>
			<MediaRow title={t(translation.TvPage.PopularSeries)} items={popular} priority />
			<MediaRow title={t(translation.TvPage.OnTheAir)} items={airing} />
			<MediaRow title={t(translation.TvPage.AiringToday)} items={today} />
			<MediaRow title={t(translation.TvPage.TopRated)} items={topRated} />
		</div>
	);
}
