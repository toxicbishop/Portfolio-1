import { withBasePath } from "@/utils/assetPath";
import type { Collaborator } from "@/constants";
import Image from "next/image";
import React from "react";
import { FaExternalLinkAlt, FaGithub, FaUsers, FaCode } from "react-icons/fa";

interface Props {
    title: string;
    description: string;
    category: string;
    src?: string;
    github?: string;
    live?: string;
    tech?: string[];
    collaborators?: Collaborator[];
}

const ProjectCard = ({
    title,
    description,
    category,
    src,
    github,
    live,
    tech = [],
    collaborators = [],
}: Props) => {
    const isGif = src?.toLowerCase().endsWith(".gif");

    return (
        <article className="relative overflow-hidden rounded-xl shadow-lg border border-[#2A0E61] h-full flex flex-col hover:border-purple-500 transition-colors duration-300 bg-[#03001480] backdrop-blur-md z-[20]">
            {src ? (
                <div className="relative w-full aspect-video overflow-hidden bg-[#0a0422] border-b border-[#2A0E61]">
                    <Image
                        src={withBasePath(src)}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        unoptimized={isGif}
                        className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                </div>
            ) : (
                <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-[#1b0945] via-[#0d0528] to-[#042336] border-b border-[#2A0E61] flex flex-col items-center justify-center p-6 text-center">
                    <FaCode className="text-purple-400/80 mb-3" size={34} />
                    <span className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300">
                        {title}
                    </span>
                    <span className="text-xs text-gray-400 mt-1">{category}</span>
                </div>
            )}

            <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white leading-snug">
                        {title}
                    </h3>
                    <span className="shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full border border-[#7042f861] bg-[#7042f81f] text-purple-200 whitespace-nowrap">
                        {category}
                    </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    {description}
                </p>

                {tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {tech.map((item) => (
                            <span
                                key={item}
                                className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-cyan-200"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                )}

                {collaborators.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-gray-400 pt-1">
                        <FaUsers className="text-purple-400 mr-1" size={12} />
                        <span>With:</span>
                        {collaborators.map((collab, idx) => (
                            <React.Fragment key={collab.url}>
                                <a
                                    href={collab.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-200 hover:text-cyan-400 underline underline-offset-2 transition-colors"
                                >
                                    {collab.name}
                                </a>
                                {idx < collaborators.length - 1 && (
                                    <span className="text-gray-500">,</span>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                )}

                {(live || github) && (
                    <div className="flex flex-wrap gap-3 pt-3 mt-auto border-t border-white/10">
                        {live && (
                            <a
                                href={live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-lg button-primary text-white border border-[#7042f88b] transition-colors"
                            >
                                <FaExternalLinkAlt size={11} />
                                Live Demo
                            </a>
                        )}
                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 transition-colors"
                            >
                                <FaGithub size={13} />
                                GitHub
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};

export default ProjectCard;
