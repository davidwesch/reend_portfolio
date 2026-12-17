import { ArrowDown, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button, CoordinateTag, LinkCard, RadarChart } from "reend-components";
import type { ComponentProps } from "react";
import { githubSocialLink, instagramSocialLink, linkedinSocialLink, twitterSocialLink } from "../../social_links";

function getAgeFromBirthdate(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

export default function HeroSection() {
    const { t } = useTranslation();
    const age = getAgeFromBirthdate(new Date("2007-02-09"));
    return (
        <section style={{ minHeight: '80vh' }} className="relative flex items-center bg-surface-1 overflow-hidden">
            <div className="absolute inset-0 scanline-overlay pointer-events-none" />
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />
            <div className="container mx-auto px-6 relative z-10 ">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 w-full h-full relative z-10">
                    <div className="flex-1">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <CoordinateTag label={t('home.info.education_label')} value={t('home.info.education_value')} />
                            <CoordinateTag label={t('home.info.lang_label')} value="DE / EN" />
                            <CoordinateTag label={t('home.info.age_label')} value={String(age)} />
                            <CoordinateTag label={t('home.info.location_label')} value={t('home.info.location_value')} />
                        </div>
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
                        <div className="flex flex-wrap gap-2 mt-2">
                            <Button
                                size="xs"
                                variant="link"
                                aria-label="LinkedIn"
                                onClick={
                                    () => window.open(linkedinSocialLink, "_blank", "noopener,noreferrer")
                                }
                            >
                                LinkedIn
                            </Button>
                            <Button
                                size="xs"
                                variant="ghost"
                                aria-label="GitHub"
                                onClick={
                                    () => window.open(githubSocialLink, "_blank", "noopener,noreferrer")
                                }
                            >
                                Github
                            </Button>
                            <Button
                                size="xs"
                                variant="ghost"
                                aria-label="Twitter"
                                onClick={
                                    () => window.open(twitterSocialLink, "_blank", "noopener,noreferrer")
                                }
                            >
                                Twitter
                            </Button>
                            <Button
                                size="xs"
                                variant="ghost"
                                aria-label="Instagram"
                                onClick={
                                    () => window.open(instagramSocialLink, "_blank", "noopener,noreferrer")
                                }
                            >
                                Instagram
                            </Button>
                        </div>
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
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                <Button
                    size={'icon'}
                    variant={'icon'}
                    onClick={() => window.scrollTo({ top: 720, behavior: 'smooth' })}
                >
                    <ArrowDown />
                </Button>
            </div>
        </section >
    );
}