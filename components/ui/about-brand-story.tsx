const AboutBrandStory = () => {
	return (
		<section className="border-y border-ink/10 bg-panel/60 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
			<div className="mx-auto grid max-w-360 gap-10 lg:grid-cols-12 lg:gap-16">
				<div className="lg:col-span-4">
					<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-xs">
						OUR STORY
					</p>

					<h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
						More than
						<br />
						what you wear.
					</h2>
				</div>

				<div className="space-y-6 lg:col-span-7 lg:col-start-6">
					<p className="font-display text-2xl leading-snug text-ink sm:text-3xl">
						We see clothing as a way to express yourself, not a way to become someone
						else.
					</p>

					<p className="text-sm leading-8 text-ink/65 sm:text-base">
						Esther is built around a simple idea: everyday fashion should feel
						effortless, personal, and accessible to your own sense of style.
					</p>

					<p className="text-sm leading-8 text-ink/65 sm:text-base">
						We want getting dressed to be less about having something to prove and more
						about feeling good in your own skin. Whether you prefer understated
						essentials or enjoy experimenting with different looks, your style should
						always leave room for you.
					</p>

					<p className="text-sm leading-8 text-ink/65 sm:text-base">
						That&lsquo;s the perspective behind Esther: a considered approach to
						fashion, inspired by the little things that make everyday dressing feel more
						like your own.
					</p>
				</div>
			</div>
		</section>
	);
};

export default AboutBrandStory;
