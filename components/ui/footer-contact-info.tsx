import { FooterContactInfoProps } from "@/types/footer/types";

const FooterContactInfo = ({
	Icon,
	heading,
	href = "/",
	linkText,
	isDisabledLink = false,
}: FooterContactInfoProps) => {
	return (
		<div className="flex items-start gap-3">
			<Icon size={18} className="mt-0.5 shrink-0 text-accent" />
			<div>
				<p className="text-xs font-semibold uppercase tracking-wider text-ink">{heading}</p>
				{!isDisabledLink ? (
					<a
						href={href}
						className="mt-1 inline-block text-sm text-muted transition-colors hover:text-accent">
						{linkText}
					</a>
				) : (
					<p className="mt-1 inline-block text-sm text-muted transition-colors hover:text-accent">
						{linkText}
					</p>
				)}
			</div>
		</div>
	);
};

export default FooterContactInfo;
