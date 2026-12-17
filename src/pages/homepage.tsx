import HeroSection from "./homepage_sections/hero";
import ProjectsSection from './homepage_sections/projects';
import FooterComponent from "../components/footer";
import HistorySection from "./homepage_sections/history";
import StatsSection from "./homepage_sections/stats";

export default function HomePage() {
    return (
        <div className="relative min-h-screen w-full overflow-x-hidden">
            <main className="relative z-0">
                <HeroSection />
                <ProjectsSection />
                <HistorySection />
                <StatsSection />
                <FooterComponent />
            </main>
        </div>
    );
}