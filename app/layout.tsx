import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import { SITE_CONFIG, Socials } from "@/constants";
import { withBasePath } from "@/utils/assetPath";
import StarsCanvas from "@/components/main/StarsCanvasClient";

const inter = Inter({ subsets: ["latin"] });

const ogImageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

export const metadata: Metadata = {
    metadataBase: new URL(SITE_CONFIG.url),
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    keywords: SITE_CONFIG.keywords,
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    alternates: {
        canonical: SITE_CONFIG.url,
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE_CONFIG.url,
        siteName: SITE_CONFIG.name,
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [
            {
                url: ogImageUrl,
                width: 1200,
                height: 630,
                alt: "Pranav Arun portfolio preview",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [ogImageUrl],
    },
    robots: {
        index: true,
        follow: true,
    },
    other: {
        "geo.region": "IN-KA",
        "geo.placename": "Bengaluru",
        "geo.position": "12.9716;77.5946",
    },
    icons: {
        icon: withBasePath("/favicon.png"),
        shortcut: withBasePath("/favicon.png"),
        apple: withBasePath("/favicon.png"),
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    jobTitle: "Full-Stack & Cloud Developer",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "India",
    },
    alumniOf: {
        "@type": "EducationalOrganization",
        name: "K. S. School of Engineering & Management",
    },
    sameAs: Socials.map((social) => social.href),
    knowsAbout: [
        "Full-Stack Development",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Go",
        "Python",
        "Machine Learning",
        "Cloud Computing",
        "AWS",
        "Docker",
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd),
                    }}
                />
            </head>
            <body
                className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden max-w-[1855px] mx-auto`}
            >
                <StarsCanvas />
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
