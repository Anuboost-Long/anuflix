import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';

import { parseEpisodePath, watchPath } from '@/lib/playback/routes';
import { progressStorage } from '@/lib/progress/storage';

function subscribe(onChange: () => void) {
	window.addEventListener('anuflix:progress', onChange);
	window.addEventListener('storage', onChange);
	return () => {
		window.removeEventListener('anuflix:progress', onChange);
		window.removeEventListener('storage', onChange);
	};
}

export function useCurrentEpisode(mediaId: number, mediaType: 'tv' | 'anime' = 'tv') {
	const pathname = usePathname();
	const lastWatchedPath = useSyncExternalStore(
		subscribe,
		() => {
			const latest = progressStorage.getLatestEpisode(mediaId, mediaType);
			return latest ? watchPath(latest.media, latest.season, latest.episode) : '';
		},
		() => ''
	);
	const playing = parseEpisodePath(pathname);

	return playing?.mediaType === mediaType && playing.mediaId === mediaId
		? playing
		: parseEpisodePath(lastWatchedPath);
}

export function useHighestAnimeEpisode(mediaId: number) {
	return useSyncExternalStore(
		subscribe,
		() => progressStorage.getHighestAnimeEpisode(mediaId),
		() => 1
	);
}
