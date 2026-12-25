"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import NavigationLinks from "@/components/ui/header-navlinks";
import HeaderActions from "@/components/ui/header-actions";
import HeaderSearchPanel from "@/components/ui/header-search-panel";
import HeaderMobileNav from "@/components/ui/header-mobile-nav";
import { useFocusSearchBar, usePanelCloseEsc, usePreventBackgroundScroll } from "@/hooks/useHeader";

export function Header() {
	const pathname = usePathname() ?? "/";
	const searchInputRef = useRef<HTMLInputElement>(null);

	const [searchOpen, setSearchOpen] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	useFocusSearchBar(searchOpen, searchInputRef);
	usePanelCloseEsc(setSearchOpen, setMobileMenuOpen);
	usePreventBackgroundScroll(mobileMenuOpen);

	return (
		<>
			<header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-canvas/95 backdrop-blur-xl">
				<div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 md:h-20 lg:px-8">
					{/* Brand */}
					<Link
						href="/"
						aria-label="Esther home"
						className="shrink-0 font-display text-[1.85rem] font-semibold leading-none tracking-tight text-ink transition-colors hover:text-accent sm:text-4xl">
						Esther
					</Link>

					{/* Desktop navigation */}
					<div className="hidden flex-1 mt-2 justify-center md:flex">
						<NavigationLinks pathname={pathname} />
					</div>

					{/* Header actions */}
					<HeaderActions
						searchOpen={searchOpen}
						mobileMenuOpen={mobileMenuOpen}
						setMobileMenuOpen={setMobileMenuOpen}
						setSearchOpen={setSearchOpen}
					/>
				</div>

				{/* Desktop and mobile search panel */}
				<HeaderSearchPanel searchInputRef={searchInputRef} searchOpen={searchOpen} />

				{/* Mobile navigation */}
				<HeaderMobileNav
					setMobileMenuOpen={setMobileMenuOpen}
					mobileMenuOpen={mobileMenuOpen}
					pathname={pathname}
				/>
			</header>

			{/* Mobile menu backdrop */}
			<div
				aria-hidden="true"
				onClick={() => setMobileMenuOpen(false)}
				className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 md:hidden ${
					mobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
				}`}
			/>
		</>
	);
}
