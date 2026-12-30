'use client';

import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { SelectInput } from '@/components/shared/select-input';
import { translation } from '@/constants/translation';
import type { TmdbSeasonSummary } from '@/lib/tmdb/types';

export function SeasonSelector({
	mediaId,
	seasons,
	currentSeason,
	onSelect,
	disabled = false
}: Readonly<{
	mediaId: number;
	seasons: ReadonlyArray<TmdbSeasonSummary>;
	currentSeason: number;
	onSelect: (season: number) => void;
	disabled?: boolean;
}>) {
	const { t } = useTranslation();
	function selectSeason(season: number) {
		if (!seasons.some(({ season_number }) => season_number === season)) return;
		onSelect(season);
	}

	return (
		<div className={clsx('max-w-[60vw]')}>
			{seasons.length <= 4 ? (
				<div
					className={clsx(
						'gap-2 overflow-x-auto p-1.5 -m-1.5',
						seasons.length > 2 ? 'hidden sm:flex' : 'flex'
					)}
				>
					{seasons.map((season) => (
						<button
							key={season.id}
							aria-pressed={currentSeason === season.season_number}
							type="button"
							disabled={disabled}
							onClick={() => selectSeason(season.season_number)}
							className={clsx(
								'h-11 shrink-0 rounded-lg disabled:opacity-60',
								'border',
								'text-xs font-semibold',
								'px-3 py-2',
								'transition-colors',
								currentSeason === season.season_number
									? 'border-brand-bright bg-brand-primary text-white'
									: 'border-border bg-surface text-text-secondary hover:border-border-strong hover:bg-surface-hover'
							)}
						>
							{t(translation.Common.Season, { number: season.season_number })}
						</button>
					))}
				</div>
			) : null}

			{seasons.length > 2 ? (
				<SelectInput
					id={`season-options-${mediaId}`}
					ariaLabel={t(translation.Details.ChooseSeason)}
					options={seasons.map(({ season_number }) => ({
						label: t(translation.Common.Season, { number: season_number }),
						value: String(season_number)
					}))}
					value={String(currentSeason)}
					onChange={(season) => selectSeason(Number(season))}
					disabled={disabled}
					className={clsx('w-44', seasons.length <= 4 && 'sm:hidden')}
				/>
			) : null}
		</div>
	);
}
