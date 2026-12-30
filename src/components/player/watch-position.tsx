'use client';

import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { translation } from '@/constants/translation';
import { parseEpisodePath } from '@/lib/playback/routes';

export function WatchPosition() {
	const { t } = useTranslation();
	const playing = parseEpisodePath(usePathname());
	if (!playing) return null;

	return (
		<p className="mt-2 text-sm text-text-secondary" aria-live="polite">
			{playing.mediaType === 'tv' && (
				<>{t(translation.Common.Season, { number: playing.season })} · </>
			)}
			{t(translation.Common.Episode, { number: playing.episode })}
		</p>
	);
}
