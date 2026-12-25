import NavigationLinks from "@/components/ui/header-navlinks";
import { HeaderMobileNavProps } from "@/types/header/types";

const HeaderMobileNav = ({ mobileMenuOpen, setMobileMenuOpen, pathname }: HeaderMobileNavProps) => {
	return (
		<div
			id="mobile-navigation"
			aria-hidden={!mobileMenuOpen}
			className={`absolute inset-x-0 top-full overflow-hidden border-b border-border bg-canvas shadow-xl transition-all duration-300 md:hidden ${
				mobileMenuOpen
					? "visible translate-y-0 opacity-100"
					: "invisible -translate-y-2 opacity-0"
			}`}>
			<div className="px-4 py-3 sm:px-6">
				<NavigationLinks
					pathname={pathname}
					mobile
					onNavigate={() => setMobileMenuOpen(false)}
				/>

				<div className="mt-3 border-border pt-4">
					<p className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
						Explore Esther
					</p>
					<p className="mt-2 text-sm text-muted">
						Discover timeless styles and curated collections.
					</p>
				</div>
			</div>
		</div>
	);
};

export default HeaderMobileNav;
