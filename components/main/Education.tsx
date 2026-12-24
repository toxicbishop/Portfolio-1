import React from "react";
import { EDUCATION, SPOKEN_LANGUAGES } from "@/constants";
import { FaGraduationCap, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";

const Education = () => {
    return (
        <section
            className="flex flex-col items-center justify-center py-20 z-[20] relative px-4 md:px-10"
            id="education"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                Education &amp; Languages
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-12">
                My academic background and the languages I speak.
            </p>

            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {EDUCATION.map((edu) => (
                        <div
                            key={edu.id}
                            className="border border-[#2A0E61] hover:border-purple-500/80 transition-colors bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg shadow-[#2A0E61]/40"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                                <div className="flex items-start gap-3">
                                    <div className="p-2.5 rounded-lg bg-[#7042f826] border border-[#7042f861] text-purple-300 shrink-0 mt-0.5">
                                        <FaGraduationCap size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white leading-snug">
                                            {edu.degree}
                                        </h3>
                                        <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold text-sm mt-1">
                                            {edu.institution}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-200 w-fit shrink-0">
                                    {edu.period}
                                </span>
                            </div>

                            <p className="inline-flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                                <FaMapMarkerAlt className="text-purple-400" />
                                {edu.location}
                            </p>

                            <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm">
                                {edu.highlights.map((point) => (
                                    <li key={point} className="leading-relaxed">
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border border-[#2A0E61] hover:border-cyan-500/60 transition-colors bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg shadow-[#2A0E61]/40 h-fit">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                            <FaGlobe size={18} />
                        </div>
                        <h3 className="text-xl font-bold text-white">
                            Spoken Languages
                        </h3>
                    </div>

                    <div className="flex flex-col gap-5">
                        {SPOKEN_LANGUAGES.map((lang) => (
                            <div
                                key={lang.name}
                                className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                            >
                                <div>
                                    <p className="text-white font-medium">
                                        {lang.name}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {lang.label}
                                    </p>
                                </div>
                                <div
                                    className="flex items-center gap-1.5"
                                    aria-label={`${lang.name}: ${lang.level} out of 3`}
                                >
                                    {[1, 2, 3].map((dot) => (
                                        <span
                                            key={dot}
                                            className={`h-2.5 w-2.5 rounded-full ${
                                                dot <= lang.level
                                                    ? "bg-gradient-to-r from-purple-500 to-cyan-400"
                                                    : "bg-white/15"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
