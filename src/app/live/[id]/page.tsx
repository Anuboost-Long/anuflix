import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LivePlayer } from '@/components/live/live-player';
import { WatchBackLink } from '@/components/player/watch-back-link';
import { liveEnabled } from '@/constants/features';
import { translation } from '@/constants/translation';
import { getServerLocale, getServerTranslation } from '@/i18n/server';
import { getLiveMatch, getMatchStreams } from '@/lib/live/client';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
	params
}: Readonly<{ params: Promise<{ id: string }> }>): Promise<Metadata> {
	if (!liveEnabled) notFound();
	const match = await getLiveMatch((await params).id);
	const t = await getServerTranslation();
	return match
		? {
				title: t(translation.Metadata.MatchTitle, { title: match.title }),
				description: t(translation.Metadata.MatchDescription, { title: match.title }),
				robots: { index: false, follow: false }
			}
		: {};
}

export default async function LiveMatchPage({
	params
}: Readonly<{ params: Promise<{ id: string }> }>) {
	if (!liveEnabled) notFound();
	const match = await getLiveMatch((await params).id);
	const t = await getServerTranslation();
	const locale = await getServerLocale();
	if (!match) notFound();
	const streams = await getMatchStreams(match.sources);

	return (
		<div className="min-h-screen bg-player px-[clamp(1.25rem,4vw,4.5rem)] pb-16">
			<div className="relative mx-auto max-w-5xl pt-40">
				<WatchBackLink href="/live" label={t(translation.LivePage.BackToMatches)} />
				<LivePlayer title={match.title} streams={streams} />
				<div className="mt-7 grid gap-6 border-b border-border pb-7 lg:grid-cols-[1fr_auto] lg:items-end">
					<div>
						<span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[.16em] text-brand-light uppercase">
							<span className="size-1.5 animate-pulse rounded-full bg-brand-cyan" />{' '}
							{t(translation.Navigation.LiveSports)} · {match.category.replaceAll('-', ' ')}
						</span>
						<h1 className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
							{match.title}
						</h1>
						<time
							dateTime={new Date(match.date).toISOString()}
							className="mt-2 block text-sm text-text-secondary"
						>
							{new Intl.DateTimeFormat(locale === 'kh' ? 'km-KH' : 'en-US', {
								weekday: 'long',
								month: 'long',
								day: 'numeric',
								hour: 'numeric',
								minute: '2-digit',
								timeZone: 'UTC'
							}).format(match.date)}{' '}
							UTC
						</time>
					</div>
					<p className="max-w-lg text-xs leading-5 text-text-muted">
						{t(translation.LivePage.StreamDisclaimer)}
					</p>
				</div>
			</div>
		</div>
	);
}
