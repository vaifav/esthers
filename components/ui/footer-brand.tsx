import Link from "next/link";
import { socialLinks } from "@/links/footer";

const FooterBrand = () => {
	return (
		<div className="col-span-2 md:col-span-3 lg:col-span-2">
			<Link
				href="/"
				aria-label="Esther home"
				className="inline-block font-display text-4xl font-semibold tracking-tight text-ink transition-colors hover:text-accent">
				Esther
			</Link>

			<p className="mt-5 max-w-sm text-sm leading-7 text-muted">
				Thoughtfully curated fashion for every moment. Discover timeless styles, effortless
				elegance, and pieces that feel like you.
			</p>

			{/* Social links */}
			<div className="mt-7">
				<p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
					Follow our journey
				</p>

				<div className="flex items-center gap-2">
					{socialLinks.map((social) => {
						const Icon = social.icon;

						return (
							<a
								key={social.label}
								href={social.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`Follow Esther on ${social.label}`}
								className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
								<Icon size={17} strokeWidth={1.8} />
							</a>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default FooterBrand;
