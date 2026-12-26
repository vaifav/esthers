import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const AboutHero = () => {
  return <section className="px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
				<div className="mx-auto max-w-360">
					<div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
						<div className="lg:col-span-5">
							<p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-xs">
								GET TO KNOW ESTHER
							</p>

							<h1 className="max-w-xl font-display text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
								Style that feels
								<br />
								like <span className="text-accent">you.</span>
							</h1>

							<p className="mt-7 max-w-md text-sm leading-7 text-ink/65 sm:text-base sm:leading-8">
								We believe great style isn&lsquo;t about following every trend.
								It&lsquo;s about finding pieces that feel right, express who you
								are, and fit naturally into your everyday life.
							</p>

							<div className="mt-9">
								<Link
									href="/shop"
									className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-7 text-xs font-semibold *:text-white transition-colors hover:bg-accent motion-reduce:transition-none">
									<span>Explore our collection</span>
									<ArrowRight
										size={17}
										className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
									/>
								</Link>
							</div>

							<div className="mt-12 flex items-center gap-4 border-t border-ink/10 pt-6">
								<span className="font-display text-3xl text-accent">E.</span>
								<p className="max-w-47.5 text-[10px] leading-5 tracking-wide text-ink/55">
									AN EVERYDAY APPROACH TO PERSONAL STYLE
								</p>
							</div>
						</div>

						<div className="lg:col-span-7">
							<div className="relative aspect-4/5 overflow-hidden bg-panel sm:aspect-5/4 lg:aspect-[1.12/1]">
								<Image
									src="/images/hero-fashion.jpg"
									alt="Editorial fashion photograph representing the Esther aesthetic"
									fill
									preload
									sizes="(max-width: 1024px) 100vw, 58vw"
									className="object-cover"
								/>

								<div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

								<div className="absolute bottom-5 left-5 max-w-57.5 text-white sm:bottom-8 sm:left-8">
									<p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
										THE ESTHER POINT OF VIEW
									</p>
									<p className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
										Find your style.
										<br />
										Make it yours.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
}

export default AboutHero