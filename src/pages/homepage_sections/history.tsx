import { useTranslation } from "react-i18next";
import { Timeline, TimelineItem } from "reend-components";

export default function HistorySection() {
    const { t } = useTranslation();

    return (
        <section className="bg-surface-0 relative">
            <div className="absolute inset-0 bg-radial-glow"></div>
            <div className="absolute inset-0 bg-diagonal-lines"></div>
            <div className="section-container">
                <h2>{t("home.history.title")}</h2>
                <p className="body-text">{t("home.history.description")}</p>
                <Timeline>
                    <TimelineItem
                        status="upcoming"
                        date="02.2027"
                        title={t("home.history.language_course.title")}
                        description={t("home.history.language_course.description")}
                    />
                    <TimelineItem
                        status="current"
                        date="05.2025 - 02.2027"
                        title={t("home.history.rehatec.title")}
                        description={t("home.history.rehatec.description")}
                    />
                    <TimelineItem
                        status="complete"
                        date="09.2023 - 07.2026"
                        title={t("home.history.high_school.title")}
                        description={t("home.history.high_school.description")}
                    />
                    <TimelineItem
                        status="complete"
                        date="09.2017 - 07.2023"
                        title={t("home.history.middle_school.title")}
                        description={t("home.history.middle_school.description")}
                    />

                </Timeline>
            </div>
        </section>
    );
}