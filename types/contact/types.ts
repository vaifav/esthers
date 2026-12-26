import { ReactNode } from "react";
import { z } from "zod";

export const ENQUIRY_TYPES = [
	"general",
	"order",
	"product",
	"shipping",
	"returns",
	"other",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const contactFormSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Please enter your name.")
		.max(100, "Name must be 100 characters or fewer."),
	email: z
		.string()
		.trim()
		.min(1, "Please enter your email address.")
		.max(254, "Please enter a valid email address.")
		.pipe(z.email("Please enter a valid email address.")),
	enquiry: z.enum(ENQUIRY_TYPES),
	orderNumber: z.string().trim().max(100, "Order number must be 100 characters or fewer."),
	message: z
		.string()
		.trim()
		.min(1, "Please enter your message.")
		.min(10, "Your message must be at least 10 characters.")
		.max(5000, "Your message must be 5,000 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type ContactFormValidationResult =
	| { success: true; data: ContactFormValues }
	| { success: false; errors: FormErrors };

export interface ContactFormFieldProps {
	label: string;
	required?: boolean;
	optional?: boolean;
	error?: string;
	htmlFor: string;
	children: ReactNode;
}
