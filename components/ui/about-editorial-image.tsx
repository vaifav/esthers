import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const AboutEditorialImage = () => {
	return (
		<section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
			<div className="mx-auto grid max-w-360 gap-4 md:grid-cols-12 md:gap-5">
				<div className="relative aspect-4/5 overflow-hidden bg-panel md:col-span-7 md:aspect-[1.15/1]">
					<Image
						src="/images/hero-fashion.jpg"
						alt="Relaxed fashion editorial representing effortless everyday style"
						fill
						sizes="(max-width: 768px) 100vw, 58vw"
						className="object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none"
					/>
				</div>

				<div className="flex flex-col justify-center bg-panel p-8 sm:p-12 md:col-span-5 lg:p-14">
					<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
						YOUR STYLE, YOUR STORY
					</p>

					<h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">
						There is no
						<br />
						one way to
						<br />
						<span className="text-accent">be you.</span>
					</h2>

					<p className="mt-6 text-sm leading-8 text-ink/65">
						Some days call for simplicity. Others call for something different. Your
						style can change with your mood, your plans, and the person you&lsquo;re
						becoming. That&lsquo;s what makes it yours.
					</p>

					<Link
						href="/shop"
						className="group mt-9 inline-flex w-fit items-center gap-3 border-b border-ink/30 pb-2 text-xs font-semibold *:text-ink transition-colors hover:border-accent hover:text-accent">
						Find your next favourite
						<ArrowRight
							size={16}
							className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
						/>
					</Link>
				</div>
			</div>
		</section>
	);
};

export default AboutEditorialImage;
