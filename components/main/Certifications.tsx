import React from "react";
import { CERTIFICATIONS } from "@/constants";
import { FaAws, FaCertificate } from "react-icons/fa";

const Certifications = () => {
    return (
        <section
            className="flex flex-col items-center justify-center py-20 z-[20] relative px-4 md:px-10"
            id="certifications"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                Certifications &amp; Achievements
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-12">
                Verified cloud and AI credentials demonstrating hands-on
                foundation across AWS services.
            </p>

            <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {CERTIFICATIONS.map((cert) => {
                    const isCyan = cert.accent === "cyan";
                    return (
                        <div
                            key={cert.id}
                            className={`border border-[#2A0E61] ${
                                isCyan
                                    ? "hover:border-cyan-500/70"
                                    : "hover:border-purple-500/70"
                            } transition-colors bg-[#03001480] backdrop-blur-md rounded-2xl p-6 flex flex-col gap-4 shadow-lg shadow-[#2A0E61]/30`}
                        >
                            <div className="flex items-center justify-between">
                                <div
                                    className={`p-3 rounded-xl border ${
                                        isCyan
                                            ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                                            : "bg-[#7042f826] border-[#7042f861] text-purple-300"
                                    }`}
                                >
                                    <FaAws size={24} />
                                </div>
                                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                                    {cert.tag}
                                </span>
                            </div>

                            <h3 className="text-base font-bold text-white leading-snug flex-1">
                                {cert.title}
                            </h3>

                            <div className="flex items-center gap-2 text-xs text-gray-400 pt-3 border-t border-white/10">
                                <FaCertificate className="text-amber-400 shrink-0" />
                                <span>{cert.issuer}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Certifications;
