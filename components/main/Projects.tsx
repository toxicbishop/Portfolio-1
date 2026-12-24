"use client";

import React, { useState } from "react";
import {
    PROJECTS,
    PROJECT_CATEGORIES,
    type ProjectCategory,
} from "@/constants";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

    const filteredProjects =
        activeCategory === "All"
            ? PROJECTS
            : PROJECTS.filter((project) => project.category === activeCategory);

    return (
        <section
            className="flex flex-col items-center justify-center py-20 px-4 md:px-10 z-[20] relative"
            id="projects"
        >
            <h2 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pt-10 pb-4 text-center">
                My Projects
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mb-10">
                A collection of full-stack web apps, AI/ML pipelines, distributed
                systems, mobile apps, and open-source tools.
            </p>

            <div
                className="flex flex-wrap items-center justify-center gap-2.5 mb-12 z-[20]"
                role="group"
                aria-label="Filter projects by category"
            >
                {PROJECT_CATEGORIES.map((category) => {
                    const count =
                        category === "All"
                            ? PROJECTS.length
                            : PROJECTS.filter((p) => p.category === category)
                                  .length;
                    const isActive = activeCategory === category;

                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                                isActive
                                    ? "bg-gradient-to-r from-purple-600/80 to-cyan-600/80 text-white border-purple-400 shadow-lg shadow-purple-900/40"
                                    : "bg-[#03001480] text-gray-300 border-[#7042f861] hover:border-purple-400 hover:text-white"
                            }`}
                        >
                            {category}{" "}
                            <span className="text-xs opacity-75">({count})</span>
                        </button>
                    );
                })}
            </div>

            <div className="h-full w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        src={project.src}
                        title={project.title}
                        description={project.description}
                        category={project.category}
                        github={project.github}
                        live={project.live}
                        tech={project.tech}
                        collaborators={project.collaborators}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;
