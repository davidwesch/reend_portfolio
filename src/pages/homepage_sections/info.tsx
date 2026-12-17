import { SquareArrowUpRightExit } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button, Card, RadarChart, SelectSeparator, Separator, Stat, StatGrid } from "reend-components";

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
                        <h3 className="mb-4">{t("home.socials.title")}</h3>
                        <Card className="px-6 py-4">
                            <div className="flex flex-col gap-4">
                                <Button
                                    variant={'secondary'}
                                    onClick={() => window.open("https://github.com/davidwesch", "_blank")}
                                >
                                    <div className="flex gap-2 items-center">
                                        <p>{t("home.socials.github_label")}</p>
                                        <SquareArrowUpRightExit className="size-4"></SquareArrowUpRightExit>
                                    </div>
                                </Button>
                                <Button
                                    variant={'secondary'}
                                    onClick={() => window.open("https://www.linkedin.com/in/david-wesch", "_blank")}
                                >
                                    <div className="flex gap-2 items-center">
                                        <p>{t("home.socials.linkedin_label")}</p>
                                        <SquareArrowUpRightExit className="size-4"></SquareArrowUpRightExit>
                                    </div>
                                </Button>
                                <Button
                                    variant={'secondary'}
                                    onClick={() => window.open("https://x.com/davidewesch", "_blank")}
                                >
                                    <div className="flex gap-2 items-center">
                                        <p>{t("home.socials.x_label")}</p>
                                        <SquareArrowUpRightExit className="size-4"></SquareArrowUpRightExit>
                                    </div>
                                </Button>
                                <Button
                                    variant={'secondary'}
                                    onClick={() => window.open("https://www.instagram.com/davidewesch", "_blank")}
                                >
                                    <div className="flex gap-2 items-center">
                                        <p>{t("home.socials.instagram_label")}</p>
                                        <SquareArrowUpRightExit className="size-4"></SquareArrowUpRightExit>
                                    </div>
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section >
    );
}

