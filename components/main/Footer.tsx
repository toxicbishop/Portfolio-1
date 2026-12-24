import React from "react";
import Link from "next/link";
import { SITE_CONFIG, Socials } from "@/constants";
import { withBasePath } from "@/utils/assetPath";
import {
    FaGithub,
    FaGitlab,
    FaLinkedin,
    FaInstagram,
    FaDiscord,
    FaTwitter,
    FaFileDownload,
    FaEnvelope,
} from "react-icons/fa";

const renderIcon = (key: string) => {
    switch (key) {
        case "github":
            return <FaGithub size={16} />;
        case "gitlab":
            return <FaGitlab size={16} />;
        case "linkedin":
            return <FaLinkedin size={16} />;
        case "twitter":
            return <FaTwitter size={16} />;
        case "instagram":
            return <FaInstagram size={16} />;
        case "discord":
            return <FaDiscord size={16} />;
        default:
            return null;
    }
};

const Footer = () => {
    return (
        <footer className="w-full h-full bg-[#03001480] border-t border-[#2A0E61] text-gray-200 shadow-lg px-6 py-12 z-[50] relative mt-10">
            <div className="max-w-7xl flex flex-col items-center justify-center m-auto">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
                    <div className="flex flex-col items-center sm:items-start">
                        <div className="font-bold text-[16px] text-white mb-4">
                            Explore
                        </div>
                        <div className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-300">
                            <Link
                                href="/#about"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                About Me
                            </Link>
                            <Link
                                href="/#skills"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Skills
                            </Link>
                            <Link
                                href="/#experience"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Experience
                            </Link>
                            <Link
                                href="/#education"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Education
                            </Link>
                            <Link
                                href="/#projects"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Projects
                            </Link>
                            <Link
                                href="/#hackathons"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Hackathons
                            </Link>
                            <Link
                                href="/#certifications"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Certifications
                            </Link>
                        </div>
                    </div>

                    <div className="flex flex-col items-center sm:items-start">
                        <div className="font-bold text-[16px] text-white mb-4">
                            Social Media
                        </div>
                        <div className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-300">
                            {Socials.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-row items-center gap-2 hover:text-cyan-400 transition-colors"
                                >
                                    {renderIcon(social.iconKey)}
                                    <span>{social.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col items-center sm:items-start">
                        <div className="font-bold text-[16px] text-white mb-4">
                            Legal &amp; Links
                        </div>
                        <div className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-300">
                            <Link
                                href="/privacy"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="hover:text-cyan-400 transition-colors"
                            >
                                Terms &amp; Conditions
                            </Link>
                            <a
                                href={withBasePath(SITE_CONFIG.resumePath)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
                            >
                                <FaFileDownload size={14} />
                                <span>Resume (PDF)</span>
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col items-center sm:items-start">
                        <div className="font-bold text-[16px] text-white mb-4">
                            Contact
                        </div>
                        <div className="flex flex-col items-center sm:items-start gap-2.5 text-sm text-gray-300">
                            <a
                                href={`mailto:${SITE_CONFIG.email}`}
                                className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
                            >
                                <FaEnvelope size={14} />
                                <span>{SITE_CONFIG.email}</span>
                            </a>
                            <span className="text-gray-400 text-xs">
                                {SITE_CONFIG.location}
                            </span>
                            <Link
                                href="/contact"
                                className="mt-2 inline-block px-4 py-1.5 rounded-lg button-primary text-white border border-[#7042f88b] text-xs font-medium"
                            >
                                Send a Message
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="w-full pt-6 border-t border-white/10 text-sm text-gray-400 text-center">
                    &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All
                    rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
