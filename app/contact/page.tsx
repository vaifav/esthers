import { ContactCta } from "@/components/ui/contact-cta";
import { ContactForm } from "@/components/ui/contact-form";
import { ContactHero } from "@/components/ui/contact-hero";
import { ContactInfo } from "@/components/ui/contact-info";

export default function ContactPage() {
	return (
		<main className="min-h-screen bg-canvas">
			<ContactHero />

			<section className="px-5 py-14 sm:px-8 sm:py-20">
				<div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
					<ContactInfo />
					<ContactForm />
				</div>
			</section>

			<ContactCta />
		</main>
	);
}
