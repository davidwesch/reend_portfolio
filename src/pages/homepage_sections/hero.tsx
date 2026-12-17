import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LinkCard, RadarChart } from "reend-components";

export default function HeroSection() {
    const { t } = useTranslation();
    return (
        <section style={{ minHeight: '80vh' }} className="relative flex items-center bg-surface-1 overflow-hidden">
            <div className="absolute inset-0 scanline-overlay pointer-events-none" />
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />
            <div className="container mx-auto px-6 relative z-10 ">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 w-full h-full relative z-10">
                    <div className="flex-1">
                        <p className="font-display text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                            ◆ {t('home.header.label')}
                        </p>
                        <h1 className="font-display text-6xl font-black uppercase tracking-tight text-foreground mb-6">
                            DAVID WESCH
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-xl mb-8">
                            {t('home.header.subtitle')}
                        </p>
                        <LinkCard
                            title={t('home.header.contact_button')}
                            icon={<span className="text-primary"><Mail></Mail></span>}
                            href="mailto:info@davidwesch.de"
                            className="max-w-96"
                        />
                    </div>
                    <div className="flex-1 flex items-center">
                        <RadarChart
                            data={[
                                { label: "Flutter", value: 95 },
                                { label: "Python", value: 68 },
                                { label: t("home.skills.english"), value: 46 },
                                { label: "AI", value: 65 },
                                { label: "TypeScript", value: 52 },
                            ]} />
                    </div>
                </div>
            </div>
        </section>
    );
}