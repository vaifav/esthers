import Link from "next/link";

const FooterLinkGroup = ({
	title,
	links,
}: {
	title: string;
	links: { label: string; href: string }[];
}) => {
	return (
		<div>
			<h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
				{title}
			</h3>

			<ul className="flex flex-col gap-3.5">
				{links.map((link) => (
					<li key={link.href}>
						<Link
							href={link.href}
							className="inline-flex text-sm text-muted transition-all duration-200 hover:translate-x-1 hover:text-accent">
							{link.label}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
};

export default FooterLinkGroup;
