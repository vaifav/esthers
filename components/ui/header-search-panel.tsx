import { HeaderSearchPanelProps } from "@/types/header/types";
import { Search, ArrowRight } from "lucide-react";

const HeaderSearchPanel = ({ searchOpen, searchInputRef }: HeaderSearchPanelProps) => {
	return (
		<div
			id="site-search-panel"
			aria-hidden={!searchOpen}
			className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
				searchOpen
					? "grid-rows-[1fr] opacity-100"
					: "pointer-events-none grid-rows-[0fr] opacity-0"
			}`}>
			<div className="overflow-hidden">
				<div className="border-t border-border bg-canvas px-4 py-6 sm:px-6 md:py-8">
					<div className="mx-auto max-w-3xl">
						<p className="mb-4 font-display text-xl text-ink sm:text-2xl">
							What are you looking for?
						</p>

						<form
							action="/shop"
							method="get"
							role="search"
							className="flex flex-col gap-3 sm:flex-row">
							<div className="relative min-w-0 flex-1">
								<label htmlFor="site-search" className="sr-only">
									Search the collection
								</label>

								<Search
									aria-hidden="true"
									size={19}
									strokeWidth={1.7}
									className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
								/>

								<input
									ref={searchInputRef}
									id="site-search"
									name="q"
									type="search"
									placeholder="Search dresses, tops, collections..."
									className="h-12 w-full rounded-xl border border-border bg-panel pl-11 pr-4 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15"
								/>
							</div>

							<button
								type="submit"
								className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-7 text-sm font-semibold text-canvas transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
								Search
								<ArrowRight size={17} />
							</button>
						</form>

						<p className="mt-3 text-xs text-muted sm:text-sm">
							Search our collection by product name or category.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default HeaderSearchPanel;
