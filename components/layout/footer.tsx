import { Mail, MapPin, Phone } from "lucide-react";
import FooterLinkGroup from "@/components/ui/footer-link-group";
import FooterContactInfo from "@/components/ui/footer-contact-info";
import FooterNewsletter from "@/components/ui/footer-newsletter";
import FooterBrand from "@/components/ui/footer-brand";
import { footerLinks } from "@/links/footer";
import FooterBottom from "../ui/footer-bottom";

export function Footer() {
	return (
		<footer className="border-t border-border bg-canvas">
			{/* Newsletter section */}
			<FooterNewsletter />

			{/* Main footer */}
			<div className="mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
				<div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-8">
					{/* Brand information */}
					<FooterBrand />

					{/* Footer link Group */}
					<FooterLinkGroup title="Shop" links={footerLinks.shop} />
					<FooterLinkGroup title="Company" links={footerLinks.company} />
					<FooterLinkGroup title="Help & Support" links={footerLinks.support} />
					<FooterLinkGroup title="Information" links={footerLinks.legal} />
				</div>

				{/* Contact information */}
				<div className="mt-14 grid gap-6 border-t border-border pt-9 sm:grid-cols-2 lg:grid-cols-3">
					<FooterContactInfo
						Icon={Mail}
						heading="Email us"
						linkText="support@yourdomain.com"
						href="mailto:support@yourdomain.com"
					/>
					<FooterContactInfo
						Icon={Phone}
						heading="Call us"
						linkText="+91 00000 00000"
						href="tel:+910000000000"
					/>
					<FooterContactInfo
						Icon={MapPin}
						heading="Our location"
						linkText="Add your business address here."
					/>
				</div>

				{/* Bottom bar */}
				<FooterBottom />
			</div>
		</footer>
	);
}
