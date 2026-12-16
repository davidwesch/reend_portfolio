import HeroSection from "./homepage_sections/hero";
import ProjectsSection from './homepage_sections/projects';
import FooterComponent from "../components/footer";

export default function HomePage() {
    return (
        <div>
            <HeroSection></HeroSection>

            <ProjectsSection></ProjectsSection>

            <FooterComponent></FooterComponent>
        </div>);
}