import { useTranslation } from "react-i18next";
import { Card, CardBody, CardDescription, CardMeta, CardTitle, ScanDivider } from "reend-components";

export default function ProjectsSection() {
    const { t } = useTranslation();
    return (
        <section className="bg-grid-pattern">
            <div className="container mx-auto px-6 py-12">
                <h1>{t("home.projects.title")}</h1>
                <ScanDivider className="m-8" label={t("home.projects.active_label")}></ScanDivider>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <ProjectCard project="home_server" />
                    <ProjectCard project="vocab_scroller" />
                    <ProjectCard project="ibd_food_scanner" />
                </div>
            </div>
        </section>
    );
}

function ProjectCard(project: { project: string }) {
    const { t } = useTranslation();
    const state = t(`home.projects.${project.project}.state`);
    const title = t(`home.projects.${project.project}.title`);
    const description = t(`home.projects.${project.project}.description`);
    return (
        <Card hoverable>
            <CardBody>
                <CardMeta>{state}</CardMeta>
                <CardTitle className="text-2xl">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardBody>
        </Card>
    );
}