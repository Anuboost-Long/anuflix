export default function Loading() {
	return (
		<div className="min-h-screen bg-background" aria-busy="true">
			<div className="flex min-h-[60svh] flex-col justify-end gap-4 bg-linear-to-b from-surface to-background px-[clamp(1.25rem,4vw,4.5rem)] pb-10">
				<span className="h-12 w-2/3 max-w-md rounded-lg bg-surface" />
				<span className="h-4 w-4/5 max-w-xl rounded bg-surface" />
				<span className="h-11 w-36 rounded-lg bg-surface" />
			</div>
			<div className="space-y-10 px-[clamp(1.25rem,4vw,4.5rem)] py-10">
				{Array.from({ length: 2 }, (_, row) => (
					<div key={row}>
						<span className="mb-4 block h-7 w-44 rounded bg-surface" />
						<div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7 max-sm:[&>span:nth-child(n+4)]:hidden sm:max-lg:[&>span:nth-child(n+6)]:hidden">
							{Array.from({ length: 7 }, (_, card) => (
								<span key={card} className="aspect-2/3 animate-pulse rounded-xl bg-surface" />
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
