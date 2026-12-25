"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";

const FooterNewsletter = () => {
	const [email, setEmail] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [newsletterMessage, setNewsletterMessage] = useState("");
	const [subscribed, setSubscribed] = useState(false);

	async function handleNewsletterSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();

		if (!email.trim() || submitting) return;

		setSubmitting(true);
		setNewsletterMessage("");

		try {
			const response = await fetch("/api/newsletter", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					email: email.trim(),
				}),
			});

			const result = await response.json();

			if (!response.ok) {
				throw new Error(result.message || "Unable to subscribe. Please try again.");
			}

			setSubscribed(true);
			setNewsletterMessage(result.message || "You're successfully subscribed!");
			setEmail("");
		} catch (error) {
			setSubscribed(false);
			setNewsletterMessage(
				error instanceof Error ? error.message : "Something went wrong. Please try again.",
			);
		} finally {
			setSubmitting(false);
		}
	}
	return (
		<section className="border-b border-border bg-panel/50">
			<div className="grid  gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:py-16 lg:px-8">
				<div className="max-w-lg">
					<span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
						The Esther Newsletter
					</span>

					<h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
						A little inspiration,
						<br className="hidden sm:block" />
						delivered to your inbox.
					</h2>

					<p className="mt-3 max-w-md text-sm leading-7 text-muted">
						Be the first to discover new arrivals, exclusive offers, styling
						inspiration, and everything happening at Esther.
					</p>
				</div>

				<div className="w-full md:pl-6 lg:pl-12">
					<form
						onSubmit={handleNewsletterSubmit}
						className="flex flex-col gap-3 sm:flex-row">
						<div className="relative min-w-0 flex-1">
							<label htmlFor="newsletter-email" className="sr-only">
								Your email address
							</label>

							<Mail
								size={18}
								strokeWidth={1.7}
								aria-hidden="true"
								className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
							/>

							<input
								id="newsletter-email"
								type="email"
								name="email"
								autoComplete="email"
								required
								maxLength={254}
								value={email}
								onChange={(event) => {
									setEmail(event.target.value);
									setNewsletterMessage("");
									setSubscribed(false);
								}}
								placeholder="Enter your email address"
								disabled={submitting}
								className="h-13 w-full rounded-xl border border-border bg-canvas pl-11 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15 disabled:opacity-60"
							/>
						</div>

						<button
							type="submit"
							disabled={submitting || !email.trim()}
							className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-xl bg-ink px-7 text-sm font-semibold text-canvas transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
							{submitting ? "Joining..." : "Subscribe"}
							{!submitting && <ArrowRight size={17} />}
						</button>
					</form>

					<div aria-live="polite" className="mt-3 min-h-5">
						{newsletterMessage && (
							<p
								className={`flex items-center gap-2 text-xs ${
									subscribed ? "text-accent" : "text-red-600"
								}`}>
								{subscribed && <Check size={14} />}
								{newsletterMessage}
							</p>
						)}
					</div>

					<p className="text-xs leading-5 text-muted">
						By subscribing, you agree to receive marketing emails from Esther. You can
						unsubscribe at any time. Read our{" "}
						<Link
							href="/privacy-policy"
							className="underline underline-offset-2 transition-colors hover:text-accent">
							Privacy Policy
						</Link>
						.
					</p>
				</div>
			</div>
		</section>
	);
};

export default FooterNewsletter;
