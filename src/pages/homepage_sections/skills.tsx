import { useTranslation } from "react-i18next";
import { Card, RadarChart, SelectSeparator, Separator, Stat, StatGrid } from "reend-components";

function getAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

export default function SkillsSection() {
    const { t } = useTranslation();

    const age = getAge(new Date(2007, 2, 9));
    const keyClassName = "text-muted-foreground text-base font-normal mb-0 p-0";
    const valueClassName = "text-foreground text-base font-semibold col-span-2 mb-0 p-0";
    return (
        <section className="bg-surface-0 relative">
            <div className="absolute inset-0 bg-radial-glow"></div>
            <div className="absolute inset-0 bg-diagonal-lines"></div>
            <div className="section-container">
                <div className="flex min-w-full flex-col md:flex-row items-center md:items-start gap-6 md:gap-12">
                    <div className="flex-1 flex flex-col items-center gap-6 justify-center">
                        <h3 className="mb-4">{t("home.info.title")}</h3>
                        <Card className="px-6 py-4">
                            <div className="grid grid-cols-3 gap-4">
                                <span className={keyClassName}>{t("home.info.name_label")}</span>
                                <span className={valueClassName}>David Wesch</span>
                                <span className={keyClassName}>{t("home.info.age_label")}</span>
                                <span className={valueClassName}>{`${age} ${t("home.info.age_unit")}`}</span>
                                <span className={keyClassName}>{t("home.info.location_label")}</span>
                                <span className={valueClassName}>{t("home.info.location_value")}</span>
                                <span className={keyClassName}>{t("home.info.email_label")}</span>
                                <span className={valueClassName}>info@davidwesch.de</span>
                            </div>
                        </Card>
                    </div>
                    <Separator orientation="vertical" variant="glow"></Separator>
                    <div className="flex-1 flex flex-col items-center gap-6">
                        <h3 className="mb-4">{t("home.skills.title")}</h3>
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
        </section >
    );
}

