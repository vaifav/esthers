import AboutHero from "@/components/ui/about-hero";
import AboutBrandStory from "@/components/ui/about-brand-story";
import AboutClosingCta from "@/components/ui/about-closing-cta";
import AboutBrandPrinciple from "@/components/ui/about-brand-principle";
import AboutEditorialImage from "@/components/ui/about-editorial-image";

export default function AboutContent() {
	return (
		<main className="overflow-hidden bg-canvas text-ink">
			<AboutHero />
			<AboutBrandStory />
			<AboutBrandPrinciple />
			<AboutEditorialImage />
			<AboutClosingCta />
		</main>
	);
}
