import { MediaRow } from "@/components/media/media-row";
import { WatchHero } from "@/components/player/watch-hero";
import { translation } from "@/constants/translation";
import { getServerTranslation } from "@/i18n/server";
import { getAnimeDetails } from "@/lib/anilist/queries";
import clsx from "clsx";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WatchAnimePage({
	params,
}: Readonly<{
	params: Promise<{ id: string; episode?: string[] }>;
}>) {
	const values = await params;
	const t = await getServerTranslation();
	const id = Number(values.id);
	const episode = Number(values.episode?.[0] ?? 1);
	if (
		!Number.isInteger(id) ||
		!Number.isInteger(episode) ||
		episode < 1 ||
		(values.episode?.length ?? 0) > 1
	)
		notFound();
	const anime = await getAnimeDetails(id);
	if (!anime) notFound();

	return (
		<div className={clsx("min-h-dvh bg-player px-[clamp(1rem,4vw,4rem)] pb-10")}>
			<div className={clsx("mx-auto max-w-5xl")}>
				<WatchHero
					media={anime.media}
					episode={anime.media.animeFormat === "movie" ? undefined : episode}
					backHref={`/anime/${id}`}
					backLabel={t(translation.Common.BackToDetails)}
				/>
				<div className={clsx("border-b border-white/10 pb-6")}>
					<h1 className={clsx("text-xl font-bold text-white sm:text-2xl")}>{anime.media.title}</h1>
				</div>
				<div className={clsx("pt-10")}>
					<MediaRow
						title={t(translation.Details.MoreLikeThis)}
						eyebrow={t(translation.Details.KeepExploring)}
						items={anime.recommendations}
						gutter={false}
					/>
				</div>
			</div>
		</div>
	);
}
