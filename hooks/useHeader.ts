"use client";

import { RefObject, useEffect } from "react";

type Props = (func: ((val: boolean) => boolean) | boolean) => void;

// Focus search input when opened.
export const useFocusSearchBar = (
	searchOpen: boolean,
	searchInputRef: RefObject<HTMLInputElement | null>,
) => {
	useEffect(() => {
		if (searchOpen) {
			const timeout = window.setTimeout(() => {
				searchInputRef.current?.focus();
			}, 50);

			return () => window.clearTimeout(timeout);
		}
	}, [searchOpen, searchInputRef]);
};

// Prevent background scrolling when mobile menu is open.
export const usePreventBackgroundScroll = (mobileMenuOpen: boolean) => {
	useEffect(() => {
		if (!mobileMenuOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [mobileMenuOpen]);
};

// Close panels using Escape.
export const usePanelCloseEsc = (setSearchOpen: Props, setMobileMenuOpen: Props) => {
	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				setSearchOpen(false);
				setMobileMenuOpen(false);
			}
		}

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [setSearchOpen, setMobileMenuOpen]);
};
