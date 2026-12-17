import HeroSection from "./homepage_sections/hero";
import ProjectsSection from './homepage_sections/projects';
import FooterComponent from "../components/footer";
import SkillsSection from "./homepage_sections/skills";
import HistorySection from "./homepage_sections/history";

export default function HomePage() {
    return (
        <div className="relative min-h-screen w-full overflow-x-hidden">
            <main className="relative z-0">
                <HeroSection />
                <ProjectsSection />
                <HistorySection />
                <SkillsSection />
                <FooterComponent />
            </main>
        </div>
    );
}