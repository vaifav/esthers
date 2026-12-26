import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContactCta() {
	return (
		<section className="border-t border-border px-5 py-16 text-center sm:px-8 sm:py-20">
			<p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
				While you&lsquo;re here
			</p>

			<h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">
				Discover something you&lsquo;ll love.
			</h2>

			<p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
				Explore the Esther collection and find pieces that feel like you.
			</p>

			<Link
				href="/shop"
				className="mt-8 inline-flex items-center gap-3 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:border-accent hover:text-accent">
				Explore the collection
				<ArrowRight size={15} />
			</Link>
		</section>
	);
}
