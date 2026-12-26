import { ContactFormFieldProps } from "@/types/contact/types";

export function ContactFormField({
	label,
	required,
	optional,
	error,
	htmlFor,
	children,
}: ContactFormFieldProps) {
	const errorId = `${htmlFor}-error`;

	return (
		<div className="min-w-0">
			<label
				htmlFor={htmlFor}
				className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-ink">
				{label}
				{required && <span className="text-accent">*</span>}
				{optional && <span className="font-normal text-muted">(Optional)</span>}
			</label>

			{children}

			{error && (
				<p id={errorId} className="mt-2 text-xs text-red-700" role="alert">
					{error}
				</p>
			)}
		</div>
	);
}
