import { type LucideIcon } from "lucide-react";

export interface FooterContactInfoProps {
	Icon: LucideIcon;
	heading: string;
	href?: string;
	linkText: string;
	isDisabledLink?: boolean;
}
