import Link from 'next/link';

import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';

export default async function NotFound() {
	const t = await getServerTranslation();
	return (
		<div className="flex min-h-[75vh] items-center justify-center px-6 text-center">
			<div className="enter-panel">
				<span className="page-eyebrow">404</span>
				<h1 className="page-title">{t(translation.NotFound.Title)}</h1>
				<p className="mx-auto mt-4 max-w-md leading-7 text-text-secondary">
					{t(translation.NotFound.Description)}
				</p>
				<div className="mt-7 flex flex-wrap justify-center gap-3 text-sm font-semibold">
					<Link
						href="/"
						className="inline-flex h-11 items-center rounded-lg bg-brand-primary px-5 text-white hover:bg-brand-bright"
					>
						{t(translation.Navigation.Home)}
					</Link>
					<Link
						href="/discover"
						className="inline-flex h-11 items-center rounded-lg border border-border px-5 hover:bg-surface"
					>
						{t(translation.Navigation.Discover)}
					</Link>
				</div>
			</div>
		</div>
	);
}
