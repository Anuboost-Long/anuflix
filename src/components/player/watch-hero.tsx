import { Player } from "@/components/player/player";
import { WatchBackLink } from "@/components/player/watch-back-link";
import { tmdbImage } from "@/lib/tmdb/images";
import type { MediaItem } from "@/lib/tmdb/types";
import clsx from "clsx";
import Image from "next/image";

export function WatchHero({
	media,
	season,
	episode,
	backHref,
	backLabel,
}: Readonly<{
	media: MediaItem;
	season?: number;
	episode?: number;
	backHref: string;
	backLabel: string;
}>) {
	const backdrop = tmdbImage.backdrop(media.backdropPath);

	return (
		<section
			className={clsx(
				"relative left-1/2 isolate min-h-[76vh] w-screen -translate-x-1/2 pb-[clamp(2rem,5vw,4rem)]",
			)}
		>
			<div className={clsx("absolute inset-0 overflow-hidden bg-background-secondary")}>
				{backdrop ? (
					<Image
						src={backdrop}
						alt=""
						fill
						priority
						sizes="(max-width: 1280px) 100vw, 1280px"
						className={clsx("object-cover object-center")}
					/>
				) : null}
				<div
					className={clsx(
						"absolute inset-0",
						"bg-[linear-gradient(to_right,rgba(5,9,20,.98)_0%,rgba(5,9,20,.76)_42%,rgba(5,9,20,.2)_75%),linear-gradient(to_bottom,rgba(5,9,20,.2)_20%,#050914_100%)]",
					)}
				/>
			</div>
			<WatchBackLink href={backHref} label={backLabel} />
			<div className={clsx("relative flex min-h-[76vh] items-end justify-center px-4 pt-48")}>
				<div className={clsx("w-full max-w-4xl translate-y-[10%]")}>
					<Player media={media} season={season} episode={episode} />
				</div>
			</div>
		</section>
	);
}
