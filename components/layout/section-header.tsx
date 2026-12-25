import type { ReactNode } from "react";

type SectionHeaderVariant = "hero" | "section";

type SectionHeaderProps = {
	eyebrow: string;
	headingId?: string;
	title: ReactNode;
	description: string;
	variant?: SectionHeaderVariant;
	className?: string;
};

const variantStyles = {
	hero: {
		eyebrowRow: "mb-5 inline-flex items-center gap-2.5",
		dot: "h-2 w-2 rounded-full bg-accent",
		eyebrow: "text-xs font-semibold uppercase tracking-[0.16em] text-accent",
		heading:
			"max-w-140 font-sans text-[clamp(3rem,5.5vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-ink",
		description: "mt-6 max-w-105 text-sm leading-7 text-muted sm:text-base sm:leading-8",
	},
	section: {
		eyebrowRow: "mb-4 inline-flex items-center gap-2.5",
		dot: "size-2 rounded-full bg-accent",
		eyebrow: "text-[10px] font-semibold uppercase tracking-[0.2em] text-accent",
		heading:
			"max-w-2xl text-4xl font-semibold leading-[1.1] tracking-[-0.045em] text-ink sm:text-5xl lg:text-6xl",
		description: "mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base",
	},
} as const satisfies Record<
	SectionHeaderVariant,
	{
		eyebrowRow: string;
		dot: string;
		eyebrow: string;
		heading: string;
		description: string;
	}
>;

export function SectionHeader({
	eyebrow,
	headingId,
	title,
	description,
	variant = "section",
	className,
}: SectionHeaderProps) {
	const styles = variantStyles[variant];
	const Heading = variant === "hero" ? "h1" : "h2";

	return (
		<div className={className}>
			<div className={styles.eyebrowRow}>
				<span aria-hidden="true" className={styles.dot} />
				<span className={styles.eyebrow}>{eyebrow}</span>
			</div>

			<Heading id={headingId} className={styles.heading}>
				{title}
			</Heading>

			<p className={styles.description}>{description}</p>
		</div>
	);
}
