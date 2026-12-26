"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { ENQUIRY_OPTIONS } from "@/app/contact/constants";
import { getInputClass } from "@/helper/helper";
import { useContactForm } from "@/hooks/useContactForm";

import { ContactFormSuccess } from "@/components/ui/contact-form-success";
import { ContactFormField } from "@/components/ui/contact-form-field";
import { EnquiryType } from "@/types/contact/types";

export function ContactForm() {
	const { form, errors, isSubmitting, isSuccess, updateField, handleSubmit, resetForm } =
		useContactForm();

	return (
		<div className="rounded-sm border border-border bg-panel p-6 sm:p-9 lg:p-11">
			{isSuccess ? (
				<ContactFormSuccess onReset={resetForm} />
			) : (
				<>
					<div className="mb-9">
						<p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
							Send us a message
						</p>

						<h2 className="mt-3 font-display text-3xl text-ink">
							We&lsquo;re listening.
						</h2>

						<p className="mt-3 text-sm leading-6 text-muted">
							Fields marked with an asterisk are required.
						</p>
					</div>

					<form onSubmit={handleSubmit} noValidate>
						<div className="grid gap-6 sm:grid-cols-2">
							<ContactFormField
								label="Your name"
								required
								error={errors.name}
								htmlFor="contact-name">
								<input
									id="contact-name"
									name="name"
									type="text"
									autoComplete="name"
									maxLength={100}
									placeholder="Enter your name"
									value={form.name}
									onChange={(e) => updateField("name", e.target.value)}
									aria-invalid={Boolean(errors.name)}
									aria-describedby={
										errors.name ? "contact-name-error" : undefined
									}
									className={getInputClass(Boolean(errors.name))}
								/>
							</ContactFormField>

							<ContactFormField
								label="Email address"
								required
								error={errors.email}
								htmlFor="contact-email">
								<input
									id="contact-email"
									name="email"
									type="email"
									autoComplete="email"
									maxLength={254}
									placeholder="you@example.com"
									value={form.email}
									onChange={(e) => updateField("email", e.target.value)}
									aria-invalid={Boolean(errors.email)}
									aria-describedby={
										errors.email ? "contact-email-error" : undefined
									}
									className={getInputClass(Boolean(errors.email))}
								/>
							</ContactFormField>

							<ContactFormField
								label="Enquiry type"
								required
								error={errors.enquiry}
								htmlFor="contact-enquiry">
								<div className="relative">
									<select
										id="contact-enquiry"
										name="enquiry"
										value={form.enquiry}
										onChange={(e) =>
											updateField(
												"enquiry",
												e.target.value as EnquiryType | "other",
											)
										}
										aria-invalid={Boolean(errors.enquiry)}
										aria-describedby={
											errors.enquiry ? "contact-enquiry-error" : undefined
										}
										className={`${getInputClass(Boolean(errors.enquiry))} appearance-none pr-11`}>
										<option value="" disabled>
											Select an enquiry
										</option>
										{ENQUIRY_OPTIONS.map((option) => (
											<option key={option.value} value={option.value}>
												{option.label}
											</option>
										))}
									</select>

									<ChevronDown
										size={17}
										className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
									/>
								</div>
							</ContactFormField>

							<ContactFormField
								label="Order number"
								optional
								error={errors.orderNumber}
								htmlFor="contact-order">
								<input
									id="contact-order"
									name="orderNumber"
									type="text"
									maxLength={100}
									placeholder="e.g. EST-12345"
									value={form.orderNumber}
									onChange={(e) => updateField("orderNumber", e.target.value)}
									aria-invalid={Boolean(errors.orderNumber)}
									aria-describedby={
										errors.orderNumber ? "contact-order-error" : undefined
									}
									className={getInputClass(Boolean(errors.orderNumber))}
								/>
							</ContactFormField>

							<div className="sm:col-span-2">
								<ContactFormField
									label="Your message"
									required
									error={errors.message}
									htmlFor="contact-message">
									<textarea
										id="contact-message"
										name="message"
										rows={6}
										maxLength={5000}
										placeholder="Tell us how we can help..."
										value={form.message}
										onChange={(e) => updateField("message", e.target.value)}
										aria-invalid={Boolean(errors.message)}
										aria-describedby={
											errors.message
												? "contact-message-error"
												: "contact-message-count"
										}
										className={`${getInputClass(Boolean(errors.message))} min-h-40 resize-y py-4`}
									/>

									<div
										id="contact-message-count"
										className="mt-2 text-right text-xs text-muted">
										{form.message.length}/5000
									</div>
								</ContactFormField>
							</div>
						</div>

						<div className="mt-8 border-t border-border pt-7">
							<p className="mb-6 text-xs leading-6 text-muted">
								Please avoid including sensitive personal or payment information in
								your message.
							</p>

							<button
								type="submit"
								disabled={isSubmitting}
								className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-7 text-xs font-semibold *:text-white transition-colors hover:bg-accent motion-reduce:transition-none">
								{isSubmitting ? (
									<>
										<span className="size-4 animate-spin rounded-full border-2 border-canvas/30 border-t-canvas" />
										<span>Validating...</span>
									</>
								) : (
									<>
										<span>Send message</span>
										<ArrowRight
											size={17}
											className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
										/>
									</>
								)}
							</button>
						</div>
					</form>
				</>
			)}
		</div>
	);
}
