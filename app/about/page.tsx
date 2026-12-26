
import type { Metadata } from "next";
import AboutContent from "@/components/sections/about-content";

export const metadata: Metadata = {
	title: "About Esther | Everyday Style, Made Personal",
	description:
		"Discover Esther, a women's fashion destination built around effortless style, everyday comfort, and the freedom to express yourself.",
	alternates: {
		canonical: "/about",
	},
	openGraph: {
		title: "About Esther | Everyday Style, Made Personal",
		description:
			"Get to know Esther and our approach to everyday women's fashion.",
		url: "/about",
		siteName: "Esther",
		type: "website",
		images: [
			{
				url: "/images/hero-fashion.jpg",
				width: 1200,
				height: 630,
				alt: "Esther women's fashion editorial",
			},
		],
	},
};

export default function About() {
	return <AboutContent />;
}
