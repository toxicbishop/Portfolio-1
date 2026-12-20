import React from "react";
import { withBasePath } from "@/utils/assetPath";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
    return (
        <div className="relative h-full w-full" id="home">
            <video
                autoPlay
                muted
                loop
                className="rotate-100 absolute md:top-[-240px] lg:top-[-335px] top-[-400px] left-0 z-[0] w-full h-full object-cover"
            >
                <source src={withBasePath("/assets/blackhole.webm")} type="video/webm" />
            </video>
            <HeroContent />
        </div>
    );
};

export default Hero;
