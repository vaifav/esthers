import { ArrowRight, Check } from "lucide-react";

type ContactFormSuccessProps = {
	onReset: () => void;
};

export function ContactFormSuccess({ onReset }: ContactFormSuccessProps) {
	return (
		<div
			className="flex min-h-125 flex-col items-center justify-center text-center"
			role="status"
			aria-live="polite">
			<div className="flex size-16 items-center justify-center rounded-full bg-accent/10 text-accent">
				<Check size={28} />
			</div>

			<p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
				Demo confirmation
			</p>

			<h2 className="mt-4 font-display text-3xl text-ink">Thank you for reaching out.</h2>

			<p className="mt-4 max-w-md text-sm leading-7 text-muted">
				Your form passed the frontend validation. This is a preview confirmation only; your
				message has not been sent or stored. We&lsquo;ll connect the form to the support
				system later.
			</p>

			<button
				type="button"
				onClick={onReset}
				className="mt-8 inline-flex rounded-full items-center gap-3 bg-ink px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-canvas transition-colors hover:bg-accent">
				Send another message
				<ArrowRight size={15} />
			</button>
		</div>
	);
}
