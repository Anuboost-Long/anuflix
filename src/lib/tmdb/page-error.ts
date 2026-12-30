import { notFound } from 'next/navigation';

import { TmdbError } from '@/lib/tmdb/client';

export function handleTmdbPageError(error: unknown): never {
	if (error instanceof TmdbError && error.status === 404) notFound();
	throw error;
}
