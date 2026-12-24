"use client";

import {
    Backend_skill,
    Database_skill,
    DevTools,
    Frontend_skill,
    Language_skill,
    libraries,
    type SkillItem,
} from "@/constants";
import React from "react";
import { withBasePath } from "@/utils/assetPath";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";
import { InView } from "react-intersection-observer";
import { slideInFromLeft, slideInFromRight } from "@/utils/motion";
import { motion } from "framer-motion";

const SKILL_GROUPS: { title: string; items: SkillItem[]; side: "left" | "right" }[] = [
    { title: "Frontend", items: Frontend_skill, side: "left" },
    { title: "Backend", items: Backend_skill, side: "right" },
    { title: "Languages", items: Language_skill, side: "left" },
    { title: "Databases", items: Database_skill, side: "right" },
    { title: "Cloud & DevOps", items: DevTools, side: "left" },
    { title: "AI / ML & Mobile", items: libraries, side: "right" },
];

const Skills = () => {
    return (
        <section
            id="skills"
            className="flex flex-col items-center justify-center gap-3 h-fit relative overflow-hidden py-20 z-[20]"
        >
            <SkillText />

            <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl px-4 md:px-10 gap-8 z-[20]">
                {SKILL_GROUPS.map((group) => (
                    <InView key={group.title} triggerOnce={true}>
                        {({ inView, ref }) => (
                            <motion.div
                                ref={ref}
                                initial="hidden"
                                animate={inView ? "visible" : "hidden"}
                                variants={
                                    group.side === "left"
                                        ? slideInFromLeft(0.25)
                                        : slideInFromRight(0.25)
                                }
                                className="rounded-xl bg-[#03001480] backdrop-blur-md text-white w-full h-full py-6 px-6 border border-[#7042f88b] hover:border-purple-400 transition-colors"
                            >
                                <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-2xl font-bold mb-5 text-center lg:text-left">
                                    {group.title}
                                </h3>
                                <div className="flex flex-row justify-center lg:justify-start flex-wrap gap-3 items-start">
                                    {group.items.map((item, index) => (
                                        <SkillDataProvider
                                            key={item.skill_name}
                                            src={item.Image}
                                            iconKey={item.iconKey}
                                            color={item.color}
                                            name={item.skill_name}
                                            width={item.width}
                                            height={item.height}
                                            index={index}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </InView>
                ))}
            </div>

            <div className="hidden md:block w-full h-full absolute top-24 pointer-events-none">
                <div className="w-full h-full z-[-10] opacity-25 absolute flex items-center justify-center bg-cover">
                    <video
                        className="w-full h-auto"
                        preload="false"
                        playsInline
                        loop
                        muted
                        autoPlay
                        src={withBasePath("/assets/cards-video.webm")}
                    />
                </div>
            </div>
        </section>
    );
};

export default Skills;
