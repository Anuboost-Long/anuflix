import { MediaGrid } from '@/components/media/media-grid';
import { Icon } from '@/components/shared/icon';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';
import { searchMedia } from '@/lib/tmdb/queries';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
	const t = await getServerTranslation();
	return { title: t(translation.Navigation.Search) };
}

export default async function SearchPage({
	searchParams
}: Readonly<{ searchParams: Promise<{ q?: string }> }>) {
	const t = await getServerTranslation();
	const query = (await searchParams).q?.trim() ?? '';
	const results = query.length >= 2 ? await searchMedia(query) : [];

	return (
		<div className="min-h-[80vh] px-[clamp(1.25rem,4vw,4.5rem)] pb-20 pt-28">
			<span className="page-eyebrow">{t(translation.SearchPage.Eyebrow)}</span>
			<h1 className="page-title">{t(translation.Navigation.Search)}</h1>
			<form className="my-8 flex h-14 max-w-3xl items-center gap-3 rounded-xl border border-border bg-surface pl-4 pr-1.5 focus-within:border-brand-bright focus-within:shadow-[0_0_0_3px_rgba(59,130,246,.15)]">
				<Icon name="search" className="size-5 shrink-0 text-text-muted" />
				<input
					name="q"
					defaultValue={query}
					minLength={2}
					placeholder={t(translation.Search.Placeholder)}
					className="h-full min-w-0 flex-1 bg-transparent text-base text-text-primary outline-none placeholder:text-text-muted"
				/>
				<button
					type="submit"
					className="h-11 rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white hover:bg-brand-bright"
				>
					{t(translation.SearchPage.Button)}
				</button>
			</form>
			{query.length < 2 ? (
				<div className="border-y border-border py-16 text-center text-sm text-text-secondary">
					{t(translation.SearchPage.Prompt)}
				</div>
			) : (
				<>
					<div className="mb-6 flex flex-wrap items-end justify-between gap-4">
						<h2 className="wrap-anywhere text-2xl font-bold text-text-primary">
							{t(translation.SearchResults.Title, { query })}
						</h2>
						<span className="text-xs text-text-muted">
							{t(translation.Common.Titles, { count: results.length })}
						</span>
					</div>
					<MediaGrid search items={results} />
				</>
			)}
		</div>
	);
}
