'use client';

import { useTranslation } from 'react-i18next';

import { translation } from '@/constants/translation';

export default function DashboardPage() {
	const { t } = useTranslation();

	return (
		<section className="min-h-[75svh] px-[clamp(1.25rem,4vw,4.5rem)] pt-28 pb-20">
			<span className="page-eyebrow">{t(translation.DashboardPage.Eyebrow)}</span>
			<h1 className="page-title">{t(translation.DashboardPage.Title)}</h1>
			<p className="mt-3 text-text-secondary">{t(translation.DashboardPage.Description)}</p>

			<div className="mt-10 grid divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
				<article className="grid gap-2 p-5 text-sm text-text-secondary [&>strong]:text-2xl [&>strong]:text-text-primary">
					<span>{t(translation.DashboardPage.Metrics.Revenue.Label)}</span>
					<strong>{t(translation.DashboardPage.Metrics.Revenue.Value)}</strong>
				</article>
				<article className="grid gap-2 p-5 text-sm text-text-secondary [&>strong]:text-2xl [&>strong]:text-text-primary">
					<span>{t(translation.DashboardPage.Metrics.ActiveUsers.Label)}</span>
					<strong>{t(translation.DashboardPage.Metrics.ActiveUsers.Value)}</strong>
				</article>
				<article className="grid gap-2 p-5 text-sm text-text-secondary [&>strong]:text-2xl [&>strong]:text-text-primary">
					<span>{t(translation.DashboardPage.Metrics.Conversion.Label)}</span>
					<strong>{t(translation.DashboardPage.Metrics.Conversion.Value)}</strong>
				</article>
			</div>
		</section>
	);
}
