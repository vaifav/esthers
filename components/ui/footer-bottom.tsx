import FooterBackToTopButton from "./footer-back-to-top-button";

const FooterBottom = () => {
	return (
		<div className="mt-12 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
			<p className="text-xs leading-6 text-muted">© {2026} Esther. All rights reserved.</p>

			{/* Payment methods */}
			<div className="flex flex-wrap items-center gap-2">
				<span className="mr-1 text-xs text-muted">Secure payments</span>

				{["VISA", "Mastercard", "UPI", "RuPay"].map((method) => (
					<span
						key={method}
						className="inline-flex h-7 items-center rounded-md border border-border bg-panel px-2.5 text-[10px] font-bold tracking-wide text-muted">
						{method}
					</span>
				))}
			</div>

			{/* Back to top */}
			<FooterBackToTopButton />
		</div>
	);
};

export default FooterBottom;
