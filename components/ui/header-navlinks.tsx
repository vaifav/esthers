import Link from "next/link";
import { navigationItems } from "@/links/header";
import { NavigationLinksProps } from "@/types/header/types";

const NavigationLinks = ({ pathname, mobile = false, onNavigate }: NavigationLinksProps) => {
    return (
        <nav aria-label={mobile ? "Mobile navigation" : "Main navigation"}>
            <ul className={mobile ? "flex flex-col" : "flex items-center gap-8"}>
                {navigationItems.map((item) => {
                    const isActive =
                        pathname === item.href ||
                        (item.href !== "/" && pathname.startsWith(`${item.href}/`));

                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                onClick={onNavigate}
                                aria-current={isActive ? "page" : undefined}
                                className={
                                    mobile
                                        ? `flex min-h-12 items-center border-b border-border px-2 text-sm font-medium transition-colors hover:text-accent ${
                                                isActive ? "text-accent" : "text-ink"
                                            }`
                                        : `relative flex h-7 items-center text-sm font-medium transition-colors hover:text-accent ${
                                                isActive ? "text-accent" : "text-ink"
                                            }`
                                }>
                                {item.label}

                                {!mobile && isActive && (
                                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-accent" />
                                )}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default NavigationLinks