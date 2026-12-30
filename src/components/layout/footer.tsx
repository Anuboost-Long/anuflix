'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { Brand } from '@/components/shared/brand';
import { liveEnabled } from '@/constants/features';
import { translation } from '@/constants/translation';

export function Footer() {
	const { t } = useTranslation();

	return (
		<footer
			className={clsx(
				'grid gap-3 lg:grid-cols-[1fr_auto] lg:items-start',
				'border-t border-border',
				'text-sm text-text-muted',
				'mx-[clamp(1.25rem,4vw,4.5rem)] mb-20 py-10 md:mb-0'
			)}
		>
			<Brand />
			<p className={clsx('max-w-lg leading-6 lg:col-start-1')}>
				{t(translation.Footer.Description)}
			</p>
			<nav
				aria-label={t(translation.Footer.Navigation)}
				className={clsx(
					'flex flex-wrap gap-x-5 font-medium [&>a]:inline-flex [&>a]:min-h-11 [&>a]:min-w-11 [&>a]:justify-center [&>a]:items-center [&>a:hover]:text-brand-light lg:col-start-2 lg:row-start-1',
					'text-text-secondary'
				)}
			>
				<Link href="/anime">{t(translation.Navigation.Anime)}</Link>
				{liveEnabled ? <Link href="/live">{t(translation.Navigation.LiveSports)}</Link> : null}
				<Link href="/discover">{t(translation.Navigation.Discover)}</Link>
				<Link href="/my-list">{t(translation.Navigation.MyList)}</Link>
				<Link href="/settings">{t(translation.Navigation.Settings)}</Link>
				<a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">
					TMDB
				</a>
			</nav>
			<small className={clsx('mt-3 text-xs leading-5 lg:col-span-2')}>
				{t(translation.Footer.Disclaimer)}
			</small>
		</footer>
	);
}
