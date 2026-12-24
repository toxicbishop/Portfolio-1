import About from "@/components/main/About";
import Certifications from "@/components/main/Certifications";
import Contact from "@/components/main/Contact";
import Education from "@/components/main/Education";
import Experience from "@/components/main/Experience";
import Hackathons from "@/components/main/Hackathons";
import Hero from "@/components/main/Hero";
import Projects from "@/components/main/Projects";
import Skills from "@/components/main/Skills";

export default function Home() {
    return (
        <main className="h-full w-full">
            <div className="flex flex-col gap-12 md:gap-20">
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Education />
                <Projects />
                <Hackathons />
                <Certifications />
                <Contact />
            </div>
        </main>
    );
}
