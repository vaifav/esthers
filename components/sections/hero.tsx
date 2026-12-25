import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";

export default function Hero() {
	return (
		<section aria-labelledby="hero-heading" className="overflow-hidden bg-canvas">
			<div className="mx-auto grid w-full max-w-360 grid-cols-1 items-center gap-9 px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 md:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-14 lg:py-16 xl:px-20">
				{/* HERO CONTENT */}
				<div className="order-2 flex w-full flex-col items-start text-left lg:order-1">
					<SectionHeader
						variant="hero"
						headingId="hero-heading"
						eyebrow="Everyday style, made easy"
						title={
							<>
								Wear what
								<br />
								makes you <span className="text-accent">feel good.</span>
							</>
						}
						description="Discover everyday clothing you'll love to live in. From effortless essentials to your next favourite outfit, find styles that feel just like you."
					/>

					{/* CTA BUTTONS */}
					<div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
						{/* Primary CTA */}
						<Link
							href="/shop"
							className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-accent px-8 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent hover:*:text-white sm:w-auto">
							<span>Shop all styles</span>
							<ArrowRight
								aria-hidden="true"
								size={17}
								strokeWidth={2}
								className="transition-transform duration-200 group-hover:translate-x-1"
							/>
						</Link>

						{/* Secondary CTA */}
						<Link
							href="/shop?sort=newest"
							className="inline-flex min-h-14 w-full items-center justify-center rounded-full border border-ink/20 bg-transparent px-8 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto">
							New arrivals
						</Link>
					</div>

					{/* Supporting detail */}
					<div className="mt-10 w-full flex items-center gap-3 border-t border-border pt-5">
						<span className="text-sm font-medium text-ink">Simple styles.</span>
						<span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
						<span className="text-sm text-muted">Everyday comfort.</span>
					</div>
				</div>

				{/* HERO IMAGE */}
				<div className="order-2 w-full lg:order-2">
					<div className="relative isolate aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-panel sm:aspect-5/4 lg:aspect-4/4.5">
						<Image
							src="/images/hero-fashion.jpg"
							alt="Women's casual everyday clothing collection"
							fill
							preload
							quality={90}
							sizes="(max-width: 639px) 100vw, (max-width: 1023px) 90vw, 52vw"
							className="object-cover object-center"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
