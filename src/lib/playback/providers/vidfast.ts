import type { PlaybackProvider, PlaybackRequest } from "@/lib/playback/types";

function buildPlayerUrl(request: PlaybackRequest) {
	const base = process.env.NEXT_PUBLIC_VIDFAST_BASE_URL ?? "https://vidfast.vc";
	const theme = (process.env.NEXT_PUBLIC_PLAYER_COLOR ?? "1D8FFF").replace("#", "");
	let path: string;

	switch (request.mediaType) {
		case "movie":
			path = `/movie/${request.mediaId}`;
			break;
		case "tv":
			path = `/tv/${request.mediaId}/${request.season ?? 1}/${request.episode ?? 1}`;
			break;
		case "anime":
			path = request.animeMovie
				? `/movie/${request.mediaId}`
				: `/tv/${request.mediaId}/1/${request.episode ?? 1}`;
			break;
	}

	const params = new URLSearchParams({ theme, title: "false", poster: "true" });
	if (request.startTime && request.startTime > 0) params.set("startAt", String(Math.floor(request.startTime)));

	return `${base}${path}?${params}`;
}

export const vidfastProvider: PlaybackProvider = { buildPlayerUrl };
