import type { ReactNode } from "react";

type InfoItemProps = {
	icon: ReactNode;
	title: string;
	description: string;
};

export function ContactInfoItem({ icon, title, description }: InfoItemProps) {
	return (
		<div className="flex gap-4">
			<div className="flex size-11 shrink-0 items-center justify-center border border-border text-accent">
				{icon}
			</div>

			<div>
				<h3 className="text-sm font-semibold text-ink">{title}</h3>
				<p className="mt-2 max-w-sm text-sm leading-6 text-muted">{description}</p>
			</div>
		</div>
	);
}
