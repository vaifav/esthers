import Link from "next/link";
import { ArrowRight } from "lucide-react";

const AboutClosingCta = () => {
	return (
		<section className="bg-ink px-5 py-20 text-center text-white sm:px-8 lg:px-12 lg:py-28">
			<div className="mx-auto max-w-3xl">
				<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55 sm:text-xs">
					YOUR NEXT CHAPTER STARTS HERE
				</p>

				<h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
					Feel good.
					<br />
					Look like <span className="text-accent">you.</span>
				</h2>

				<p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base">
					Explore the collection and find pieces that feel right for your everyday.
				</p>

				<Link
					href="/shop"
					className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-canvas px-8 text-xs font-semibold *:text-ink transition-colors hover:bg-accent hover:text-white motion-reduce:transition-none">
					<span>Explore Esther</span>
					<ArrowRight
						size={17}
						className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
					/>
				</Link>
			</div>
		</section>
	);
};

export default AboutClosingCta;
