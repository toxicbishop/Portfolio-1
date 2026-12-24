"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { withBasePath } from "@/utils/assetPath";
import Image from "next/image";
import {
    SiPython,
    SiC,
    SiCplusplus,
    SiDart,
    SiNodedotjs,
    SiPostgresql,
    SiRedis,
    SiFirebase,
    SiPrisma,
    SiNginx,
    SiLinux,
    SiPytorch,
    SiTensorflow,
    SiFlutter,
    SiReact,
    SiIonic,
    SiAwslambda,
    SiGoogle,
} from "react-icons/si";
import { FaAws, FaDatabase } from "react-icons/fa";
import type { SkillItem } from "@/constants";

interface Props {
    src?: string;
    iconKey?: SkillItem["iconKey"];
    color?: string;
    name: string;
    width: number;
    height: number;
    index: number;
}

const renderIcon = (
    iconKey: NonNullable<SkillItem["iconKey"]>,
    size: number,
    color?: string
) => {
    const props = { size, style: color ? { color } : undefined };
    switch (iconKey) {
        case "python":
            return <SiPython {...props} />;
        case "c":
            return <SiC {...props} />;
        case "cpp":
            return <SiCplusplus {...props} />;
        case "dart":
            return <SiDart {...props} />;
        case "nodejs":
            return <SiNodedotjs {...props} />;
        case "postgresql":
            return <SiPostgresql {...props} />;
        case "redis":
            return <SiRedis {...props} />;
        case "firebase":
            return <SiFirebase {...props} />;
        case "prisma":
            return <SiPrisma {...props} />;
        case "aws":
            return <FaAws {...props} />;
        case "lambda":
            return <SiAwslambda {...props} />;
        case "nginx":
            return <SiNginx {...props} />;
        case "linux":
            return <SiLinux {...props} />;
        case "pytorch":
            return <SiPytorch {...props} />;
        case "tensorflow":
            return <SiTensorflow {...props} />;
        case "flutter":
            return <SiFlutter {...props} />;
        case "reactnative":
            return <SiReact {...props} />;
        case "ionic":
            return <SiIonic {...props} />;
        case "chromadb":
            return <FaDatabase {...props} />;
        case "gemini":
            return <SiGoogle {...props} />;
    }
};

const SkillDataProvider = ({
    src,
    iconKey,
    color,
    name,
    width,
    height,
    index,
}: Props) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
    });

    const imageVariants = {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0 },
    };

    const animationDelay = Math.min(index * 0.06, 0.5);
    return (
        <motion.div
            ref={ref}
            initial="hidden"
            variants={imageVariants}
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: animationDelay, duration: 0.35 }}
            title={name}
            className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-lg hover:bg-[#7042f81f] transition-colors min-w-[68px]"
        >
            <div className="flex items-center justify-center h-[44px] w-[44px]">
                {src ? (
                    <Image
                        src={withBasePath(src)}
                        width={width}
                        height={height}
                        alt={name}
                        className="object-contain max-h-[42px] max-w-[42px]"
                    />
                ) : iconKey ? (
                    renderIcon(iconKey, 36, color)
                ) : null}
            </div>
            <span className="text-[11px] text-gray-300 text-center leading-tight whitespace-nowrap">
                {name}
            </span>
        </motion.div>
    );
};

export default SkillDataProvider;
