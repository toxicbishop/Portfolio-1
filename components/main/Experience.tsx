import React from "react";
import { EXPERIENCES } from "@/constants";
import { FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

const Experience = () => {
    return (
        <section
            className="flex flex-col items-center justify-center py-20 z-[20] relative px-4 md:px-10"
            id="experience"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                Experience &amp; Leadership
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-12">
                My hands-on engineering internship and community service journey.
            </p>

            <div className="w-full max-w-4xl flex flex-col gap-8">
                {EXPERIENCES.map((exp) => (
                    <div
                        key={exp.id}
                        className="w-full border border-[#2A0E61] hover:border-purple-500/80 transition-colors bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-10 shadow-lg shadow-[#2A0E61]/50"
                    >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                            <div>
                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                    <h3 className="text-2xl font-bold text-white">
                                        {exp.role}
                                    </h3>
                                    <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#7042f861] bg-[#7042f81f] text-purple-200">
                                        {exp.badge}
                                    </span>
                                </div>
                                {exp.organizationUrl ? (
                                    <a
                                        href={exp.organizationUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-lg text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold hover:underline"
                                    >
                                        {exp.organization}
                                        <FaExternalLinkAlt
                                            size={12}
                                            className="text-cyan-400"
                                        />
                                    </a>
                                ) : (
                                    <p className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold">
                                        {exp.organization}
                                    </p>
                                )}
                            </div>
                            <div className="flex flex-col md:items-end gap-1 shrink-0">
                                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-200">
                                    {exp.period}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                                    <FaMapMarkerAlt className="text-purple-400" />
                                    {exp.location}
                                </span>
                            </div>
                        </div>

                        <p className="text-gray-200 mb-5 text-base">
                            {exp.summary}
                        </p>

                        <ul className="list-disc list-inside text-gray-300 space-y-2.5 mb-6">
                            {exp.highlights.map((item) => (
                                <li
                                    key={item.label}
                                    className="leading-relaxed"
                                >
                                    <span className="font-semibold text-white">
                                        {item.label}
                                    </span>{" "}
                                    — {item.text}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-cyan-200"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
