import clsx from 'clsx';

import { LocaleSwitcher } from '@/components/shared/locale-switcher';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';

export async function generateMetadata() {
	const t = await getServerTranslation();
	return { title: t(translation.SettingsPage.Title) };
}

export default async function SettingsPage() {
	const t = await getServerTranslation();

	return (
		<section
			aria-labelledby="settings-title"
			className={clsx('min-h-[75vh] px-[clamp(1.25rem,4vw,4.5rem)] pt-28 pb-24')}
		>
			<div className={clsx('max-w-3xl')}>
				<span className={clsx('page-eyebrow')}>{t(translation.SettingsPage.Eyebrow)}</span>
				<h1 id="settings-title" className={clsx('page-title')}>
					{t(translation.SettingsPage.Title)}
				</h1>
				<p
					className={clsx(
						'mt-3 max-w-xl text-sm leading-6 sm:text-base sm:leading-7 text-text-secondary'
					)}
				>
					{t(translation.SettingsPage.Description)}
				</p>

				<div className={clsx('mt-8 border-t border-border pt-8')}>
					<section aria-labelledby="language-setting" className={clsx('max-w-2xl')}>
						<div>
							<h2 id="language-setting" className={clsx('text-base font-bold text-text-primary')}>
								{t(translation.SettingsPage.Preferences.Language.Title)}
							</h2>
							<p className={clsx('mt-1 max-w-lg text-sm leading-6 text-text-secondary')}>
								{t(translation.SettingsPage.Preferences.Language.Description)}
							</p>
						</div>
						<div className={clsx('mt-5')}>
							<LocaleSwitcher />
						</div>
					</section>
				</div>

				<p className={clsx('mt-4 text-xs text-text-muted')}>
					{t(translation.SettingsPage.SavedOnDevice)}
				</p>
			</div>
		</section>
	);
}
