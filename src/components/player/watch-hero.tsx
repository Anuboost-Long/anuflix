import clsx from 'clsx';
import Image from 'next/image';

import { Player } from '@/components/player/player';
import { WatchBackLink } from '@/components/player/watch-back-link';
import { tmdbImage } from '@/lib/tmdb/images';
import type { MediaItem } from '@/lib/tmdb/types';

export function WatchHero({
	media,
	season,
	episode,
	backHref,
	backLabel
}: Readonly<{
	media: MediaItem;
	season?: number;
	episode?: number;
	backHref: string;
	backLabel: string;
}>) {
	const backdrop = tmdbImage.backdrop(media.backdropPath);

	return (
		<section className={clsx('relative isolate pb-6')}>
			<div
				className={clsx('absolute inset-y-0 inset-x-[calc(50%-50vw)] overflow-hidden bg-player')}
			>
				{backdrop ? (
					<Image
						src={backdrop}
						alt=""
						fill
						priority
						sizes="(max-width: 1280px) 100vw, 1280px"
						className={clsx('object-cover object-center')}
					/>
				) : null}
				<div
					className={clsx(
						'absolute inset-0',
						'bg-[linear-gradient(to_right,rgba(5,9,20,.98)_0%,rgba(5,9,20,.76)_42%,rgba(5,9,20,.2)_75%),linear-gradient(to_bottom,rgba(2,4,10,.4)_10%,#02040a_96%)]'
					)}
				/>
			</div>
			<WatchBackLink href={backHref} label={backLabel} />
			<div className={clsx('relative pt-40')}>
				<div className={clsx('w-full overflow-hidden rounded-xl')}>
					<Player media={media} season={season} episode={episode} />
				</div>
			</div>
		</section>
	);
}
