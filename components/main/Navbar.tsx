"use client";

import { Socials } from "@/constants";
import { withBasePath } from "@/utils/assetPath";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import {
    FaBars,
    FaTimes,
    FaGithub,
    FaLinkedin,
    FaGitlab,
    FaInstagram,
    FaDiscord,
    FaTwitter,
} from "react-icons/fa";

const NAV_LINKS = [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Hackathons", href: "/#hackathons" },
    { label: "Contact", href: "/#contact" },
];

const renderSocialIcon = (key: string) => {
    switch (key) {
        case "github":
            return <FaGithub size={20} />;
        case "linkedin":
            return <FaLinkedin size={20} />;
        case "gitlab":
            return <FaGitlab size={20} />;
        case "twitter":
            return <FaTwitter size={20} />;
        case "instagram":
            return <FaInstagram size={20} />;
        case "discord":
            return <FaDiscord size={20} />;
        default:
            return null;
    }
};

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const headerSocials = Socials.filter((s) =>
        ["linkedin", "github", "twitter", "instagram", "discord"].includes(
            s.iconKey
        )
    );

    return (
        <header className="w-full h-[65px] fixed top-0 left-0 right-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001480] backdrop-blur-md z-50 px-5 md:px-10 max-w-[1855px] mx-auto md:rounded-full">
            <div className="w-full h-full flex flex-row items-center justify-between m-auto gap-4">
                <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="h-auto w-auto flex flex-row items-center shrink-0"
                >
                    <div className="h-[40px] w-[40px] rounded-full overflow-hidden border border-[#7042f88b]">
                        <Image
                            src={withBasePath("/assets/pranav.png")}
                            alt="Pranav Arun logo"
                            width={150}
                            height={150}
                            className="cursor-pointer hover:animate-spin object-cover h-full w-full"
                        />
                    </div>
                    <span className="font-bold ml-[10px] block text-gray-200 md:text-lg text-base whitespace-nowrap">
                        Pranav Arun
                    </span>
                </Link>

                <nav className="hidden lg:flex flex-row items-center justify-center">
                    <div className="flex items-center justify-between gap-6 h-auto border border-[#7042f861] bg-[#0300145e] px-6 py-2 rounded-full text-gray-200 text-sm">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="cursor-pointer hover:text-cyan-400 transition-colors whitespace-nowrap"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </nav>

                <div className="hidden md:flex flex-row gap-4 text-gray-200 items-center shrink-0">
                    {headerSocials.map((social) => (
                        <a
                            href={social.href}
                            key={social.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            title={social.name}
                            className="hover:text-cyan-400 transition-colors"
                        >
                            {renderSocialIcon(social.iconKey)}
                        </a>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    className="lg:hidden text-gray-200 hover:text-cyan-400 p-2 transition-colors"
                >
                    {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
                </button>
            </div>

            {menuOpen && (
                <div className="lg:hidden absolute top-[65px] left-0 right-0 bg-[#030014f2] backdrop-blur-lg border-b border-[#7042f88b] px-6 py-6 shadow-xl">
                    <div className="flex flex-col gap-4">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="text-gray-200 hover:text-cyan-400 text-base font-medium transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <div className="flex flex-row flex-wrap gap-5 pt-5 mt-5 border-t border-white/10 text-gray-200">
                        {Socials.map((social) => (
                            <a
                                href={social.href}
                                key={social.name}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                className="hover:text-cyan-400 transition-colors"
                            >
                                {renderSocialIcon(social.iconKey)}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
