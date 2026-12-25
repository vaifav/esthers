import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { HeaderActionsProps } from "@/types/header/types";

type Props = (func: ((val: boolean) => boolean) | boolean) => void;

function toggleSearch(setSearchOpen: Props, setMobileMenuOpen: Props) {
	setSearchOpen((current: boolean) => !current);
	setMobileMenuOpen(false);
}

function toggleMobileMenu(setSearchOpen: Props, setMobileMenuOpen: Props) {
	setMobileMenuOpen((current) => !current);
	setSearchOpen(false);
}

const iconButtonClass =
	"inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink transition-all duration-200 hover:bg-panel hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:size-11";

const HeaderActions = ({
	searchOpen,
	setSearchOpen,
	mobileMenuOpen,
	setMobileMenuOpen,
}: HeaderActionsProps) => {
	return (
		<div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
			{/* Search */}
			<button
				type="button"
				onClick={() => toggleSearch(setSearchOpen, setMobileMenuOpen)}
				aria-label={searchOpen ? "Close search" : "Open search"}
				aria-expanded={searchOpen}
				aria-controls="site-search-panel"
				className={iconButtonClass}>
				{searchOpen ? (
					<X size={20} strokeWidth={1.7} />
				) : (
					<Search size={20} strokeWidth={1.7} />
				)}
			</button>

			{/* Wishlist */}
			<button type="button" className={iconButtonClass}>
				<Link href="/wishlist" aria-label="Wishlist">
					<Heart size={20} strokeWidth={1.7} />
				</Link>
			</button>

			{/* Cart */}
			<button type="button" className={iconButtonClass}>
				<Link href="/cart" aria-label="Shopping cart" className={iconButtonClass}>
					<ShoppingBag size={20} strokeWidth={1.7} />
				</Link>
			</button>

			{/* Mobile menu */}
			<button
				type="button"
				onClick={() => toggleMobileMenu(setSearchOpen, setMobileMenuOpen)}
				aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-navigation"
				className={`${iconButtonClass} cursor-pointer md:hidden`}>
				{mobileMenuOpen ? (
					<X size={21} strokeWidth={1.7} />
				) : (
					<Menu size={21} strokeWidth={1.7} />
				)}
			</button>
		</div>
	);
};

export default HeaderActions;
