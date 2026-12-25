import { EmblaViewportRefType } from "embla-carousel-react";
import { RefObject } from "react";

export interface HomeGalleryLayout {
	columns: number;
	rows: number;
}

export interface HomeGalleryItem {
	id: string;
	src: string;
	alt: string;
	title: string;
	category: string;
	layout: HomeGalleryLayout;
}

export interface HomeGalleryCardProps {
	item: HomeGalleryItem;
	index: number;
	onOpen: (index: number, trigger: HTMLElement) => void;
}

export interface HomeGalleryCarouselProps {
	isOpen: boolean;
	activeItem: HomeGalleryItem | null;
	activeIndex: number | null;
	closeButtonRef: RefObject<HTMLButtonElement | null>;
	emblaRef: EmblaViewportRefType;
	showNext: () => void;
	openLightbox: (index: number, trigger: HTMLElement) => void;
	showPrevious: () => void;
	closeLightbox: () => void;
}
