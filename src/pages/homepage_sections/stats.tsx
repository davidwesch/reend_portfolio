import { Shield, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HoloCard } from "reend-components";

export default function StatsSection() {
    const { t } = useTranslation();

    return (
        <section className="bg-surface-1 relative">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="section-container">
                <h3 className="mb-4">{t("home.stats.title")}</h3>
                <p className="text-muted-foreground text-base font-normal mb-0 p-0">{t("home.stats.description")}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                    <HoloCard
                        title={t("home.stats.apps.title")}
                        subtitle={t("home.stats.apps.description")}
                        icon={Smartphone}
                        value="3"
                    />
                    <HoloCard
                        title="PROJECTS"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                    <HoloCard
                        title="DEFENSE GRID"
                        subtitle="Automated perimeter scan"
                        icon={Shield}
                        value="A+"
                    />
                </div>
            </div>
        </section >
    );
}