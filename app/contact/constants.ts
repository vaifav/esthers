import type { ContactFormValues, EnquiryType } from "@/types/contact/types";

export const INITIAL_CONTACT_FORM: ContactFormValues = {
	name: "",
	email: "",
	enquiry: "other",
	orderNumber: "",
	message: "",
};

export const ENQUIRY_OPTIONS: { value: EnquiryType; label: string }[] = [
	{ value: "general", label: "General enquiry" },
	{ value: "order", label: "Order assistance" },
	{ value: "product", label: "Product information" },
	{ value: "shipping", label: "Shipping and delivery" },
	{ value: "returns", label: "Returns and exchanges" },
	{ value: "other", label: "Something else" },
];
