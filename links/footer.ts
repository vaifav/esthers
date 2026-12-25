import { X } from "lucide-react";

export const footerLinks = {
    shop: [
        { label: "All Products", href: "/shop" },
        { label: "New Arrivals", href: "/shop?sort=newest" },
        { label: "Best Sellers", href: "/shop?sort=popular" },
        { label: "Collections", href: "/collections" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Story", href: "/about#our-story" },
        { label: "Contact Us", href: "/contact" },
        { label: "Careers", href: "/careers" },
    ],
    support: [
        { label: "FAQs", href: "/faq" },
        { label: "Shipping & Delivery", href: "/shipping" },
        { label: "Returns & Exchanges", href: "/returns" },
        { label: "Track Your Order", href: "/track-order" },
    ],
    legal: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Refund Policy", href: "/refund-policy" },
        { label: "Cookie Policy", href: "/cookie-policy" },
    ],
};

export const socialLinks = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/yourhandle",
        icon: X,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/yourhandle",
        icon: X,
    },
    {
        label: "Twitter",
        href: "https://x.com/yourhandle",
        icon: X,
    },
];