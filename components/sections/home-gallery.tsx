"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useHomeGalleryCarousel } from "@/hooks/useHomeGalleryCarousel";
import { homeGallery } from "@/lib/home-gallery";
import { SectionHeader } from "@/components/layout/section-header";
import HomeGalleryCard from "@/components/ui/home-gallery-card";
import HomeGalleryCarousel from "@/components/ui/home-gallery-carousel";


export default function HomeGallery() {
	const carouselActions = useHomeGalleryCarousel();

	return (
		<>
			<section
				aria-labelledby="gallery-heading"
				className="px-5 py-10 sm:px-8 lg:px-12 lg:py-20">
				<div className="mx-auto max-w-360">
					{/* Section heading */}
					<div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
						<SectionHeader
							variant="section"
							headingId="gallery-heading"
							eyebrow="A glimpse into Esther"
							description="Everyday moments, effortless outfits, and little details that make personal style feel like you."
							title={
								<>
									A little inspiration, <br />a lot of{" "}
									<span className="text-accent">style.</span>
								</>
							}
						/>

						<Link
							href="/shop"
							className="group inline-flex min-h-12 w-fit items-center justify-center gap-3 rounded-full border border-ink/20 px-6 text-xs font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-white motion-reduce:transition-none">
							<span>Explore the collection</span>

							<ArrowRight
								size={17}
								className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
							/>
						</Link>
					</div>

					{/* Editorial gallery grid */}
					<div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:auto-rows-47.5 md:gap-4 lg:auto-rows-57.5 lg:gap-5">
						{homeGallery.map((item, index) => (
							<HomeGalleryCard
								key={item.id}
								item={item}
								index={index}
								onOpen={carouselActions.openLightbox}
							/>
						))}
					</div>
				</div>
			</section>

			{/* Lightbox with Embla Carousel */}
			<HomeGalleryCarousel {...carouselActions}/>
		</>
	);
}
