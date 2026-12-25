import { HomeGalleryLayout } from "@/types/home/types";

const galleryLayoutClasses: Record<string, string> = {
	"7-2": "md:col-span-7 md:row-span-2",
	"5-1": "md:col-span-5 md:row-span-1",
	"4-1": "md:col-span-4 md:row-span-1",
};

export function scrollToTop() {
	window.scrollTo({
		top: 0,
		behavior: "smooth",
	});
}

export function formatPrice(price: number) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0,
	}).format(price);
}

export function getDiscount(price: number, compareAtPrice?: number) {
	if (!compareAtPrice || compareAtPrice <= price) {
		return null;
	}

	return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getGalleryLayoutClass(layout: HomeGalleryLayout): string {
	const key = `${layout.columns}-${layout.rows}`;

	return galleryLayoutClasses[key] ?? "md:col-span-4 md:row-span-1";
}
