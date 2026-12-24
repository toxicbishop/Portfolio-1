import Link from "next/link";
import React from "react";
import { FaRocket, FaHome } from "react-icons/fa";

export default function NotFound() {
    return (
        <main className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-32 text-center relative z-[20]">
            <div className="p-4 rounded-2xl bg-[#7042f826] border border-[#7042f861] text-purple-300 mb-6">
                <FaRocket size={36} />
            </div>
            <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4">
                404
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                Lost in Space
            </h2>
            <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
                The page you&apos;re looking for drifted out of orbit or
                doesn&apos;t exist. Let&apos;s get you back to base.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 py-2.5 px-6 button-primary text-white text-sm font-medium rounded-lg border border-[#7042f88b] hover:border-purple-400 transition-colors"
                >
                    <FaHome size={14} />
                    Back to Home
                </Link>
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 py-2.5 px-6 bg-white/5 hover:bg-white/10 text-gray-200 text-sm font-medium rounded-lg border border-white/15 transition-colors"
                >
                    View Projects
                </Link>
            </div>
        </main>
    );
}
