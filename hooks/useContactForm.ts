"use client";

import { useState, type FormEvent } from "react";
import { INITIAL_CONTACT_FORM } from "@/app/contact/constants";
import { validateContactForm } from "@/helper/helper";
import type { ContactFormValues, FormErrors } from "@/types/contact/types";

export function useContactForm() {
	const [form, setForm] = useState<ContactFormValues>(INITIAL_CONTACT_FORM);
	const [errors, setErrors] = useState<FormErrors>({});
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSuccess, setIsSuccess] = useState(false);

	function updateField<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) {
		setForm((current) => ({ ...current, [field]: value }));
		setSubmitError(null);

		setErrors((current) => {
			if (!current[field]) return current;
			const next = { ...current };
			delete next[field];
			return next;
		});
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (isSubmitting) {
			return;
		}

		const result = validateContactForm(form);
		if (!result.success) {
			setErrors(result.errors);
			setIsSuccess(false);
			return;
		}

		setErrors({});
		setSubmitError(null);
		setIsSubmitting(true);
		setIsSuccess(false);

		try {
			// Replace with your API call using `result.data` (trimmed/parsed values).
			await new Promise((resolve) => setTimeout(resolve, 900));
			setIsSuccess(true);
		} catch (error) {
			setSubmitError(
				error instanceof Error
					? error.message
					: "Unable to send your message. Please try again.",
			);
		} finally {
			setIsSubmitting(false);
		}
	}

	function resetForm() {
		setForm(INITIAL_CONTACT_FORM);
		setErrors({});
		setSubmitError(null);
		setIsSubmitting(false);
		setIsSuccess(false);
	}

	return {
		form,
		errors,
		submitError,
		isSubmitting,
		isSuccess,
		updateField,
		handleSubmit,
		resetForm,
	};
}
