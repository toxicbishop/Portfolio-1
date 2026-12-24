"use client";

import React, { useState } from "react";
import { SITE_CONFIG, Socials } from "@/constants";
import { ContactFormSchema, validateInput } from "@/utils/validation";
import {
    FaGithub,
    FaGitlab,
    FaLinkedin,
    FaInstagram,
    FaDiscord,
    FaTwitter,
    FaEnvelope,
    FaCopy,
    FaCheck,
    FaPaperPlane,
} from "react-icons/fa";

const renderSocialIcon = (key: string) => {
    switch (key) {
        case "github":
            return <FaGithub size={22} />;
        case "gitlab":
            return <FaGitlab size={22} />;
        case "linkedin":
            return <FaLinkedin size={22} />;
        case "twitter":
            return <FaTwitter size={22} />;
        case "instagram":
            return <FaInstagram size={22} />;
        case "discord":
            return <FaDiscord size={22} />;
        default:
            return null;
    }
};

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [error, setError] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(SITE_CONFIG.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const result = await validateInput(ContactFormSchema, formData);
        if (!result.success) {
            setError(result.error);
            return;
        }

        const subject = encodeURIComponent(
            `Portfolio Inquiry from ${result.data.name}`
        );
        const body = encodeURIComponent(
            `Name: ${result.data.name}\nEmail: ${result.data.email}\n\n${result.data.message}`
        );
        window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
        setSubmitted(true);
    };

    return (
        <section
            className="flex flex-col items-center justify-center py-20 z-[20] relative px-4 md:px-10"
            id="contact"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                Get In Touch
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-12">
                Have a project idea, collaboration opportunity, or just want to
                say hello? Drop a message or reach out on any platform below.
            </p>

            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="border border-[#2A0E61] bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col gap-6">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                            Connect With Me
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Based in {SITE_CONFIG.location}. Open to
                            internships, open-source collaborations, and
                            interesting engineering challenges.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3">
                        <a
                            href={`mailto:${SITE_CONFIG.email}`}
                            className="inline-flex items-center gap-2.5 text-sm text-gray-200 hover:text-cyan-400 transition-colors break-all"
                        >
                            <FaEnvelope className="text-purple-400 shrink-0" />
                            <span>{SITE_CONFIG.email}</span>
                        </a>
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-gray-200 transition-colors"
                        >
                            {copied ? (
                                <>
                                    <FaCheck className="text-emerald-400" />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <FaCopy />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {Socials.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-[#7042f826] border border-white/10 hover:border-purple-400 text-gray-200 hover:text-white transition-all"
                            >
                                {renderSocialIcon(social.iconKey)}
                                <span className="text-xs font-medium">
                                    {social.name}
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="border border-[#2A0E61] bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-8 flex flex-col gap-5"
                >
                    <h3 className="text-2xl font-bold text-white">
                        Send a Message
                    </h3>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="contact-name"
                            className="text-xs font-medium text-gray-300"
                        >
                            Name
                        </label>
                        <input
                            id="contact-name"
                            type="text"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                }))
                            }
                            placeholder="Your name"
                            required
                            className="w-full rounded-lg bg-[#090325] border border-[#2A0E61] focus:border-purple-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder-gray-500"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="contact-email"
                            className="text-xs font-medium text-gray-300"
                        >
                            Email
                        </label>
                        <input
                            id="contact-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    email: e.target.value,
                                }))
                            }
                            placeholder="you@example.com"
                            required
                            className="w-full rounded-lg bg-[#090325] border border-[#2A0E61] focus:border-purple-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder-gray-500"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="contact-message"
                            className="text-xs font-medium text-gray-300"
                        >
                            Message
                        </label>
                        <textarea
                            id="contact-message"
                            rows={4}
                            value={formData.message}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    message: e.target.value,
                                }))
                            }
                            placeholder="Tell me about your project or idea (min 10 characters)..."
                            required
                            className="w-full rounded-lg bg-[#090325] border border-[#2A0E61] focus:border-purple-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder-gray-500 resize-y"
                        />
                    </div>

                    {error && (
                        <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                            {error}
                        </p>
                    )}

                    {submitted && !error && (
                        <p className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-2">
                            Your email client has been opened with your message
                            pre-filled. Looking forward to hearing from you!
                        </p>
                    )}

                    <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-6 button-primary text-white text-sm font-medium rounded-lg border border-[#7042f88b] hover:border-purple-400 transition-colors cursor-pointer"
                    >
                        <FaPaperPlane size={13} />
                        Compose Email
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
