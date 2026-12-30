import { MyListGrid } from '@/components/media/my-list-grid';
import { translation } from '@/constants/translation';
import { getServerTranslation } from '@/i18n/server';

export async function generateMetadata() {
	const t = await getServerTranslation();
	return { title: t(translation.Common.MyList) };
}

export default async function MyListPage() {
	const t = await getServerTranslation();
	return (
		<div className="min-h-[75vh] px-[clamp(1.25rem,4vw,4.5rem)] pb-20 pt-28">
			<span className="page-eyebrow">{t(translation.MyListPage.Eyebrow)}</span>
			<h1 className="page-title">{t(translation.Common.MyList)}</h1>
			<p className="mb-10 mt-3 max-w-xl text-sm leading-6 sm:text-base sm:leading-7 text-text-secondary">
				{t(translation.MyListPage.Description)}
			</p>
			<MyListGrid />
		</div>
	);
}
