"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/helper/helper";

const FooterBottom = () => {
  return <div className="mt-12 flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-xs leading-6 text-muted">
						© {new Date().getFullYear()} Esther. All rights reserved.
					</p>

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
					<button
						type="button"
						onClick={scrollToTop}
						className="inline-flex items-center gap-2 self-start text-xs font-medium text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-auto">
						Back to top
						<span className="inline-flex size-8 items-center justify-center rounded-full border border-border transition-colors hover:border-accent">
							<ArrowUp size={15} />
						</span>
					</button>
				</div>
}

export default FooterBottom