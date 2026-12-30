'use client';

import clsx from 'clsx';
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

import { Icon } from '@/components/shared/icon';

type SelectOption = Readonly<{
	label: string;
	value: string;
}>;

export function SelectInput({
	ariaLabel,
	id,
	name,
	options,
	value,
	defaultValue,
	onChange,
	disabled = false,
	size = 'small',
	className
}: Readonly<{
	ariaLabel: string;
	id?: string;
	name?: string;
	options: ReadonlyArray<SelectOption>;
	value?: string;
	defaultValue?: string;
	onChange?: (value: string) => void;
	disabled?: boolean;
	size?: 'small' | 'medium';
	className?: string;
}>) {
	const generatedId = useId();
	const selectId = id ?? generatedId;
	const listId = `${selectId}-options`;
	const trigger = useRef<HTMLButtonElement>(null);
	const list = useRef<HTMLUListElement>(null);
	const search = useRef({ text: '', time: 0 });
	const [open, setOpen] = useState(false);
	const [choice, setChoice] = useState({ defaultValue, value: defaultValue });
	const selected = options.find((option) => option.value === (value ?? choice.value)) ?? options[0];

	if (choice.defaultValue !== defaultValue) setChoice({ defaultValue, value: defaultValue });
	if (open && (disabled || !selected)) setOpen(false);

	function focusOption(index?: number) {
		const menu = list.current;
		const button =
			index === undefined
				? menu?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
				: menu?.querySelectorAll('button')[index];
		if (!menu || !button) return;

		button.focus({ preventScroll: true });
		const top = button.offsetTop;
		const bottom = top + button.offsetHeight;
		if (top < menu.scrollTop) menu.scrollTop = top;
		else if (bottom > menu.scrollTop + menu.clientHeight)
			menu.scrollTop = bottom - menu.clientHeight;
	}

	useLayoutEffect(() => {
		const button = trigger.current;
		const menu = list.current;
		if (!open || !button || !menu) return;

		function position() {
			if (!button || !menu) return;
			const { top, bottom } = button.getBoundingClientRect();
			const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
			const above = top - 5.5 * rem;
			const below =
				window.innerHeight -
				bottom -
				(window.matchMedia('(min-width: 48rem)').matches ? 0.5 : 5.5) * rem;
			const upwards = below < Math.min(menu.scrollHeight + 2, 18 * rem) && above > below;
			menu.dataset.side = upwards ? 'above' : 'below';
			menu.style.maxHeight = `min(18rem, ${Math.max(0, upwards ? above : below)}px)`;
		}

		function dismiss(event: PointerEvent) {
			if (event.target instanceof Node && !button?.parentElement?.contains(event.target))
				setOpen(false);
		}

		function keepFocus(event: MouseEvent) {
			event.preventDefault();
		}

		position();
		search.current.text = '';
		focusOption();
		menu.addEventListener('mousedown', keepFocus);
		document.addEventListener('pointerdown', dismiss, true);
		window.addEventListener('resize', position);
		window.addEventListener('scroll', position);
		return () => {
			menu.removeEventListener('mousedown', keepFocus);
			document.removeEventListener('pointerdown', dismiss, true);
			window.removeEventListener('resize', position);
			window.removeEventListener('scroll', position);
		};
	}, [open]);

	function close() {
		setOpen(false);
		trigger.current?.focus({ preventScroll: true });
	}

	function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		if (event.altKey || event.ctrlKey || event.metaKey) return;
		const { key, timeStamp } = event;
		switch (key) {
			case 'Escape':
				event.stopPropagation();
				close();
				break;
			case 'Tab':
				close();
				return;
			case 'ArrowDown':
				focusOption(Math.min(index + 1, options.length - 1));
				break;
			case 'ArrowUp':
				focusOption(Math.max(index - 1, 0));
				break;
			case 'Home':
				focusOption(0);
				break;
			case 'End':
				focusOption(options.length - 1);
				break;
			default: {
				if (!/^[\p{L}\p{N}]$/u.test(key)) return;
				const previous = search.current;
				const prefix = timeStamp - previous.time < 600 ? previous.text : '';
				const text = prefix + key.toLocaleLowerCase();
				search.current = { text, time: timeStamp };
				const match = options.findIndex(
					(option) =>
						option.label.toLocaleLowerCase().startsWith(text) ||
						(option.value.startsWith(text) && /^\d/.test(text))
				);
				if (match >= 0) focusOption(match);
			}
		}
		event.preventDefault();
	}

	return (
		<div
			className={clsx('relative min-w-0 max-w-full', className)}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
			}}
		>
			{name && selected && (
				<input type="hidden" name={name} value={selected.value} disabled={disabled} />
			)}
			<button
				ref={trigger}
				type="button"
				id={selectId}
				aria-label={[ariaLabel, selected?.label].join(' ')}
				aria-expanded={open}
				aria-controls={listId}
				aria-haspopup="true"
				aria-disabled={disabled}
				onMouseDown={(event) => {
					if (open) event.preventDefault();
				}}
				onClick={() => {
					if (!disabled && selected) setOpen(!open);
				}}
				onKeyDown={(event) => {
					if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
						event.preventDefault();
						if (!disabled && selected) setOpen(true);
					}
				}}
				className={clsx(
					'flex h-11 w-full items-center justify-between gap-2 rounded-lg',
					'bg-surface',
					'border border-border',
					'text-left font-semibold text-text-primary',
					size === 'medium' ? 'text-base sm:text-sm' : 'text-sm',
					'px-3',
					'transition-colors hover:border-border-strong focus-visible:border-brand-bright aria-disabled:cursor-wait aria-disabled:opacity-60'
				)}
			>
				<span className="truncate">{selected?.label}</span>
				<Icon
					name="arrow-right"
					className={clsx(
						'size-4 shrink-0 text-text-muted motion-safe:transition-transform motion-safe:duration-150',
						open ? '-rotate-90' : 'rotate-90'
					)}
				/>
			</button>
			{open && (
				<ul
					ref={list}
					id={listId}
					aria-label={ariaLabel}
					className={clsx(
						'absolute inset-x-0 z-30 overflow-y-auto overscroll-contain rounded-lg shadow-xl',
						'data-[side=above]:bottom-full data-[side=below]:top-full',
						'bg-background-secondary',
						'border border-border-strong',
						'my-1 p-1',
						'motion-safe:transition-[opacity,translate] motion-safe:duration-150 motion-safe:starting:opacity-0',
						'motion-safe:starting:data-[side=above]:translate-y-1 motion-safe:starting:data-[side=below]:-translate-y-1'
					)}
				>
					{options.map((option, index) => (
						<li key={option.value}>
							<button
								type="button"
								tabIndex={-1}
								aria-pressed={selected === option}
								onKeyDown={(event) => navigate(event, index)}
								onClick={() => {
									close();
									if (selected === option) return;
									if (value === undefined) setChoice({ defaultValue, value: option.value });
									onChange?.(option.value);
								}}
								className={clsx(
									'flex min-h-11 w-full items-center justify-between gap-2 rounded-md',
									'text-left text-sm font-semibold wrap-anywhere text-text-primary',
									'px-2 py-1',
									'hover:bg-surface-hover aria-pressed:bg-brand-primary aria-pressed:text-white',
									'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-light'
								)}
							>
								{option.label}
								{selected === option && <Icon name="check" className="size-4 shrink-0" />}
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
