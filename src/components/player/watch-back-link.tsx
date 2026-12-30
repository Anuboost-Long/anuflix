'use client';

import clsx from 'clsx';
import { usePathname, useRouter } from 'next/navigation';

import { Icon } from '@/components/shared/icon';
import { parseEpisodePath } from '@/lib/playback/routes';
import { episodeListPath } from '@/lib/tmdb/episodes';

export function WatchBackLink({ href, label }: Readonly<{ href: string; label: string }>) {
	const router = useRouter();
	const playing = parseEpisodePath(usePathname());
	const currentHref =
		playing?.mediaType === 'tv'
			? episodeListPath(playing.mediaId, playing.season, playing.episode)
			: href;

	function goBack() {
		const detailPath = new URL(href, window.location.origin).pathname;
		const returnPath = window.history.state?.anuflixPlayerReturnPath;

		if (currentHref === href && returnPath === detailPath && window.history.length > 1) {
			router.back();
			return;
		}

		router.replace(currentHref);
	}

	return (
		<button
			type="button"
			onClick={goBack}
			className={clsx(
				'group absolute top-24 left-0 z-30 inline-flex h-11 items-center gap-2 rounded-full px-4',
				'bg-black/35 backdrop-blur-sm',
				'border border-white/10',
				'text-sm font-medium text-white',
				'transition-[background-color,border-color,translate,scale] duration-200 ease-out hover:border-white/20 hover:bg-black/60 motion-safe:hover:-translate-x-0.5 motion-safe:active:translate-x-0 motion-safe:active:scale-[.98]'
			)}
		>
			<Icon
				name="arrow-left"
				className="size-5 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-x-0.5"
			/>
			{label}
		</button>
	);
}
