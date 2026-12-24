import React from "react";
import { HACKATHONS } from "@/constants";
import { FaTrophy, FaRocket, FaExternalLinkAlt, FaUsers } from "react-icons/fa";

const Hackathons = () => {
    return (
        <section
            className="flex flex-col items-center justify-center py-20 z-[20] relative px-4 md:px-10"
            id="hackathons"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                Hackathons &amp; Competitions
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-12">
                Rapid prototyping, collaboration, and solving real-world
                problems at national-level hackathons.
            </p>

            <div className="w-full max-w-4xl flex flex-col gap-6 relative">
                {HACKATHONS.map((hack, idx) => (
                    <div
                        key={hack.id}
                        className="border border-[#2A0E61] hover:border-purple-500/80 transition-colors bg-[#03001480] backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-lg shadow-[#2A0E61]/40"
                    >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                            <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-lg bg-[#7042f826] border border-[#7042f861] text-purple-300 shrink-0 mt-0.5">
                                    {idx === 0 ? (
                                        <FaRocket size={18} />
                                    ) : (
                                        <FaTrophy size={18} />
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white leading-snug">
                                        {hack.title}
                                    </h3>
                                    <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-medium mt-1">
                                        {hack.organizer}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                                <span className="text-xs px-2.5 py-0.5 rounded-full border border-[#7042f861] bg-[#7042f81f] text-purple-200 w-fit">
                                    {hack.badge}
                                </span>
                                <span className="text-xs font-mono text-gray-400">
                                    {hack.date}
                                </span>
                            </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                            {hack.description}
                        </p>

                        <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-white">
                                    Project Built:{" "}
                                    <a
                                        href={hack.projectUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-cyan-400 hover:underline inline-flex items-center gap-1.5"
                                    >
                                        {hack.projectName}
                                        <FaExternalLinkAlt size={10} />
                                    </a>
                                </span>
                            </div>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                {hack.projectSummary}
                            </p>
                            {hack.team && hack.team.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-400 pt-1">
                                    <FaUsers
                                        className="text-purple-400 mr-1"
                                        size={12}
                                    />
                                    <span>Team:</span>
                                    {hack.team.map((member, mIdx) => (
                                        <React.Fragment key={member.url}>
                                            <a
                                                href={member.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-200 hover:text-cyan-400 underline underline-offset-2"
                                            >
                                                {member.name}
                                            </a>
                                            {mIdx < hack.team!.length - 1 && (
                                                <span>,</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Hackathons;
