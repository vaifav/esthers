"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/helper/helper";

const FooterBackToTopButton = () => {
	return (
		<button
			type="button"
			onClick={scrollToTop}
			className="cursor-pointer inline-flex items-center gap-2 self-start text-xs font-medium text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-auto">
			Back to top
			<span className="inline-flex size-8 items-center justify-center rounded-full border border-border transition-colors hover:border-accent">
				<ArrowUp size={15} />
			</span>
		</button>
	);
};

export default FooterBackToTopButton;
