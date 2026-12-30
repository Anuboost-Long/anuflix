import type { MediaItem } from '@/lib/tmdb/types';

export function watchPath(
	media: Pick<MediaItem, 'animeFormat' | 'id' | 'mediaType'>,
	season = 1,
	episode = 1
) {
	switch (media.mediaType) {
		case 'movie':
			return `/watch/movie/${media.id}`;
		case 'tv':
			return `/watch/tv/${media.id}/${season}/${episode}`;
		case 'anime':
			return `/watch/anime/${media.id}${media.animeFormat === 'movie' ? '' : `/${episode}`}`;
	}
}

export function parseEpisodePath(pathname: string) {
	const anime = /^\/watch\/anime\/(\d+)(?:\/(\d+))?$/.exec(pathname);
	if (anime) {
		return {
			mediaType: 'anime' as const,
			mediaId: Number(anime[1]),
			season: 1,
			episode: Number(anime[2] ?? 1)
		};
	}
	const match = /^\/watch\/tv\/(\d+)\/(\d+)\/(\d+)$/.exec(pathname);
	if (!match) return undefined;
	const [mediaId, season, episode] = match.slice(1).map(Number);
	return { mediaType: 'tv' as const, mediaId, season, episode };
}
