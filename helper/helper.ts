import { HomeGalleryLayout } from "@/types/home/types";
import {
	contactFormSchema,
	ContactFormValidationResult,
	type ContactFormValues,
	type FormErrors,
} from "@/types/contact/types";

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

export function validateContactForm(values: ContactFormValues): ContactFormValidationResult {
	const parsed = contactFormSchema.safeParse(values);
	if (parsed.success) {
		return { success: true, data: parsed.data };
	}

	const errors: FormErrors = {};

	for (const issue of parsed.error.issues) {
		const field = issue.path[0];
		if (typeof field === "string" && field in contactFormSchema.shape && !(field in errors)) {
			errors[field as keyof ContactFormValues] = issue.message;
		}
	}

	return { success: false, errors };
}

export function getInputClass(hasError: boolean): string {
	return [
		"w-full rounded-none border bg-canvas rounded-xl px-4 py-3.5 text-sm text-ink",
		"placeholder:text-muted/70 transition-colors",
		"focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent",
		hasError ? "border-red-600" : "border-border",
	].join(" ");
}
