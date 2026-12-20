import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import { withBasePath } from "@/utils/assetPath";
import StarsCanvas from "@/components/main/StarsCanvasClient";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Pranav Arun | Portfolio",
    description: "Welcome to Pranav Arun's professional portfolio showcase.",
    icons: {
        icon: withBasePath("/favicon.png"),
        shortcut: withBasePath("/favicon.png"),
        apple: withBasePath("/favicon.png"),
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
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
