import { Dispatch, RefObject, SetStateAction } from "react";

export interface HeaderActionsProps {
	searchOpen: boolean;
	setSearchOpen: Dispatch<SetStateAction<boolean>>;
	mobileMenuOpen: boolean;
	setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
}

export interface NavigationLinksProps {
	pathname: string;
	mobile?: boolean;
	onNavigate?: () => void;
}

export interface HeaderSearchPanelProps {
	searchOpen: boolean;
	searchInputRef: RefObject<HTMLInputElement | null>;
}

export interface HeaderMobileNavProps {
	mobileMenuOpen: boolean;
	setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
	pathname: string;
}
