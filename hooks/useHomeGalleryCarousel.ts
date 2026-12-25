import { homeGallery } from "@/lib/home-gallery";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";

export const useHomeGalleryCarousel = () => {
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);
	const initialIndexRef = useRef(0);

	const isOpen = activeIndex !== null;

	// Embla configuration
	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: true,
		align: "center",
		containScroll: false,
	});

	const activeItem = activeIndex !== null ? homeGallery[activeIndex] : null;

	// Embla navigation
	const showPrevious = useCallback(() => {
		emblaApi?.scrollPrev();
	}, [emblaApi]);

	const showNext = useCallback(() => {
		emblaApi?.scrollNext();
	}, [emblaApi]);

	const closeLightbox = useCallback(() => {
		setActiveIndex(null);
	}, []);

	const openLightbox = (index: number, trigger: HTMLElement) => {
		initialIndexRef.current = index;
		previousFocusRef.current = trigger;
		setActiveIndex(index);
	};

	// Synchronize active index with Embla.
	useEffect(() => {
		if (!emblaApi) return;

		const onSelect = () => {
			setActiveIndex(emblaApi.selectedScrollSnap());
		};

		emblaApi.on("select", onSelect);

		return () => {
			emblaApi.off("select", onSelect);
		};
	}, [emblaApi]);

	// Open the lightbox at the selected gallery image.
	useEffect(() => {
		if (!emblaApi || !isOpen) return;

		emblaApi.scrollTo(initialIndexRef.current, true);
		closeButtonRef.current?.focus();
	}, [emblaApi, isOpen]);

	// Lock page scrolling while the lightbox is open.
	// Restore focus when the lightbox closes.
	useEffect(() => {
		if (!isOpen) return;

		const previousOverflow = document.body.style.overflow;

		document.body.style.overflow = "hidden";

		return () => {
			document.body.style.overflow = previousOverflow;
			previousFocusRef.current?.focus();
		};
	}, [isOpen]);

	// Keyboard navigation and focus trapping.
	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				closeLightbox();
				return;
			}

			if (event.key === "ArrowLeft") {
				event.preventDefault();
				showPrevious();
				return;
			}

			if (event.key === "ArrowRight") {
				event.preventDefault();
				showNext();
				return;
			}

			if (event.key === "Tab") {
				const dialog = document.getElementById("gallery-lightbox");

				if (!dialog) return;

				const focusableElements = dialog.querySelectorAll<HTMLElement>(
					'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
				);

				if (focusableElements.length === 0) return;

				const firstElement = focusableElements[0];
				const lastElement = focusableElements[focusableElements.length - 1];

				if (event.shiftKey && document.activeElement === firstElement) {
					event.preventDefault();
					lastElement.focus();
				} else if (!event.shiftKey && document.activeElement === lastElement) {
					event.preventDefault();
					firstElement.focus();
				}
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isOpen, closeLightbox, showNext, showPrevious]);

	return {
		isOpen,
		activeItem,
		activeIndex,
		closeButtonRef,
		emblaRef,
		showNext,
		openLightbox,
		showPrevious,
		closeLightbox,
	};
};
