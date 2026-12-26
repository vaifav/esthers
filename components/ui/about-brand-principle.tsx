import { Heart, Sparkles, Sun } from "lucide-react";

const principles = [
	{
		number: "01",
		icon: Heart,
		title: "Feel good first",
		description:
			"Style should make you feel comfortable and confident. We believe getting dressed should feel natural, not complicated.",
	},
	{
		number: "02",
		icon: Sparkles,
		title: "Express yourself",
		description:
			"Personal style is personal for a reason. Wear what feels like you, make it your own, and leave room to experiment.",
	},
	{
		number: "03",
		icon: Sun,
		title: "Made for everyday",
		description:
			"Fashion belongs in real life. We celebrate the outfits, moments, and little details that make ordinary days feel special.",
	},
];

const AboutBrandPrinciple = () => {
	return (
		<section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
			<div className="mx-auto max-w-360">
				<div className="mx-auto mb-14 max-w-2xl text-center">
					<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-xs">
						WHAT WE BELIEVE
					</p>

					<h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
						A little less complicated.
						<br />A lot more <span className="text-accent">you.</span>
					</h2>

					<p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-ink/60 sm:text-base">
						Three simple ideas shape the way we think about style and the experience we
						want to create.
					</p>
				</div>

				<div className="grid gap-px border border-ink/10 bg-ink/10 md:grid-cols-3">
					{principles.map((principle) => {
						const Icon = principle.icon;

						return (
							<article
								key={principle.number}
								className="group flex min-h-72.5 flex-col bg-canvas p-7 sm:p-9 lg:p-10">
								<div className="flex items-center justify-between">
									<span className="text-xs tracking-widest text-ink/35">
										{principle.number}
									</span>

									<Icon
										size={22}
										strokeWidth={1.4}
										className="text-accent transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
										aria-hidden="true"
									/>
								</div>

								<div className="mt-auto pt-14">
									<h3 className="font-display text-2xl sm:text-3xl">
										{principle.title}
									</h3>

									<p className="mt-4 text-sm leading-7 text-ink/60">
										{principle.description}
									</p>
								</div>
							</article>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default AboutBrandPrinciple;
