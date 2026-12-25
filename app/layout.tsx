import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

/* Fonts */

const dmSans = DM_Sans({
	variable: "--font-dm-sans",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
});

const playfairDisplay = Playfair_Display({
	variable: "--font-playfair",
	subsets: ["latin"],
	weight: ["500", "600"],
	display: "swap",
});

/* SEO Metadata */

export const metadata: Metadata = {
	applicationName: "Esther",

	title: {
		default: "Esther | Women's Clothing",
		template: "%s | Esther",
	},

	description:
		"Discover women's clothing at Esther. Explore our collection and find pieces that complement your personal style.",

	openGraph: {
		type: "website",
		locale: "en",
		siteName: "Esther",
		title: "Esther | Women's Clothing",
		description:
			"Discover women's clothing at Esther. Explore our collection and find pieces that complement your personal style.",
	},

	twitter: {
		card: "summary_large_image",
		title: "Esther | Women's Clothing",
		description:
			"Discover women's clothing at Esther. Explore our collection and find pieces that complement your personal style.",
	},
};

/* Viewport */

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: "#F6F2EB",
	colorScheme: "light",
};

/* Root Layout */

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${dmSans.variable} ${playfairDisplay.variable}`}>
			<body className="min-h-screen flex flex-col bg-canvas font-sans text-ink antialiased">
				<Header />
				<div className="flex-1 pt-16 md:pt-20">{children}</div>
				<Footer/>
			</body>
		</html>
	);
}
