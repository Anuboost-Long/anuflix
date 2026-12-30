export const EPISODES_PER_PAGE = 12;

export function episodePageNumber(episode: number) {
	return Math.ceil(episode / EPISODES_PER_PAGE);
}

export function episodeListPath(mediaId: number, season: number, episode: number) {
	return `/tv/${mediaId}?season=${season}&page=${episodePageNumber(episode)}`;
}
