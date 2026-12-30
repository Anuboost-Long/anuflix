'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { MediaCard } from '@/components/media/media-card';
import { translation } from '@/constants/translation';
import type { MediaItem } from '@/lib/tmdb/types';

export function MediaGrid({ items, search }: Readonly<{ items: MediaItem[]; search?: boolean }>) {
	const { t } = useTranslation();
	if (!items.length)
		return (
			<div className="empty-state">
				<h2 className="text-2xl font-bold text-text-primary">
					{t(translation.Catalog.EmptyTitle)}
				</h2>
				<p className="mt-2 text-sm text-text-secondary">
					{t(search ? translation.Search.EmptyDescription : translation.Catalog.EmptyDescription)}
				</p>
				<Link
					href="/discover"
					className="mt-6 inline-flex h-11 items-center rounded-lg bg-brand-primary px-5 text-sm font-semibold hover:bg-brand-bright"
				>
					{t(search ? translation.Navigation.Discover : translation.DiscoverPage.ClearFilters)}
				</Link>
			</div>
		);
	return (
		<div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
			{items.map((media) => (
				<MediaCard key={`${media.mediaType}-${media.id}`} media={media} />
			))}
		</div>
	);
}
