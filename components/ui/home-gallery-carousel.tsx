import Image from "next/image";
import { homeGallery } from "@/lib/home-gallery";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { HomeGalleryCarouselProps } from "@/types/home/types";

const HomeGalleryCarousel = ({ ...carouselActions }: HomeGalleryCarouselProps) => {
	const {
		isOpen,
		activeItem,
		activeIndex,
		closeButtonRef,
		emblaRef,
		showNext,
		showPrevious,
		closeLightbox,
	} = carouselActions;

	return (
		<>
			{isOpen && (
				<div
					id="gallery-lightbox"
					role="dialog"
					aria-modal="true"
					aria-label="Gallery image viewer"
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
					onClick={(event) => {
						if (event.target === event.currentTarget) {
							closeLightbox();
						}
					}}>
					<div className="relative flex h-full max-h-225 w-full max-w-6xl flex-col">
						{/* Lightbox top bar */}
						<div className="flex items-center justify-between py-3 text-white">
							<p className="text-xs tracking-[0.15em] text-white/65">
								ESTHER JOURNAL
							</p>

							<button
								ref={closeButtonRef}
								type="button"
								onClick={closeLightbox}
								aria-label="Close image viewer"
								className="flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
								<X size={20} />
							</button>
						</div>

						{/* Embla viewport */}
						<div className="relative min-h-0 flex-1">
							<div ref={emblaRef} className="h-full overflow-hidden">
								<div className="flex h-full touch-pan-y">
									{homeGallery.map((item) => (
										<div
											key={item.id}
											className="relative h-full min-w-0 flex-[0_0_100%]">
											<Image
												src={item.src}
												alt={item.alt}
												fill
												sizes="100vw"
												className="object-contain"
											/>
										</div>
									))}
								</div>
							</div>

							{/* Previous button */}
							<button
								type="button"
								onClick={showPrevious}
								aria-label="Previous image"
								className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-white/15 sm:left-4">
								<ArrowLeft size={20} />
							</button>

							{/* Next button */}
							<button
								type="button"
								onClick={showNext}
								aria-label="Next image"
								className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-white/15 sm:right-4">
								<ArrowRight size={20} />
							</button>
						</div>

						{/* Lightbox caption */}
						{activeItem && activeIndex !== null && (
							<div className="flex items-end justify-between gap-4 py-5 text-white">
								<div>
									<p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-white/50">
										{activeItem.category}
									</p>

									<h3 className="font-display text-2xl sm:text-3xl">
										{activeItem.title}
									</h3>
								</div>

								<p className="shrink-0 text-xs tabular-nums text-white/60">
									{String(activeIndex + 1).padStart(2, "0")} /{" "}
									{String(homeGallery.length).padStart(2, "0")}
								</p>
							</div>
						)}
					</div>
				</div>
			)}
		</>
	);
};

export default HomeGalleryCarousel;
