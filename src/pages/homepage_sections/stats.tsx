import { Calendar, Folder, Globe, GraduationCap, Shield, Smartphone, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { HoloCard } from "reend-components";

const GITHUB_USERNAME = "davidwesch";
const BEGINNING_OF_CODING = '2023-09-01'; // YYYY-MM-DD

export default function StatsSection() {
    const { t } = useTranslation();

    const [repositories, setRepositories] = useState<number | null>(null);
    const [repositoryLoading, setRepositoryLoading] = useState<boolean>(true);
    const [repositoryError, setRepositoryError] = useState<string | null>(null);

    const [uptime, setUptime] = useState<number | null>(null);
    const [uptimeLoading, setUptimeLoading] = useState<boolean>(true);
    const [uptimeError, setUptimeError] = useState<string | null>(null);

    const activeDays = Math.floor((new Date().getTime() - new Date(BEGINNING_OF_CODING).getTime()) / (1000 * 60 * 60 * 24));

    useEffect(() => {
        const controller = new AbortController();

        async function loadProfile() {
            setRepositoryLoading(true);
            setRepositoryError(null);

            try {
                const response = await fetch(
                    `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}`,
                    {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/vnd.github+json",
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error(`GitHub request failed (${response.status})`);
                }

                const data = await response.json();
                console.log("GitHub profile data:", data);
                setRepositories(data.public_repos);
            } catch (err) {
                if ((err as Error).name === "AbortError") return;
                setRepositoryError(err instanceof Error ? err.message : "Failed to load profile");
            } finally {
                if (!controller.signal.aborted) {
                    setRepositoryLoading(false);
                }
            }
        }

        loadProfile();
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadUptime() {
            setUptimeLoading(true);
            setUptimeError(null);

            try {
                const response = await fetch(
                    `https://uptime.davidernst0902.workers.dev`,
                    {
                        signal: controller.signal,
                    }
                );

                if (!response.ok) {
                    throw new Error(`Uptime request failed (${response.status})`);
                }

                const data = await response.json();
                console.log("Uptime data:", data);
                setUptime(data.uptime);
            } catch (err) {
                if ((err as Error).name === "AbortError") return;
                setUptimeError(err instanceof Error ? err.message : "Failed to load uptime");
            } finally {
                if (!controller.signal.aborted) {
                    setUptimeLoading(false);
                }
            }
        }


        loadUptime();

        return () => controller.abort();
    }, []);

    function getPublicRepos(): string {
        if (repositoryLoading) return "...";
        if (repositoryError) return "!";
        return repositories ? repositories.toString() : "N/A";
    }

    function getUptime(): string {
        if (uptimeLoading) return "...";
        if (uptimeError) return "!";
        return uptime ? `${uptime.toFixed(2)}%` : "N/A";
    }

    return (
        <section className="bg-surface-1 relative">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />
            <div className="absolute inset-0 scanline-overlay"></div>
            <div className="section-container">
                <h3 className="mb-4">{t("home.stats.title")}</h3>
                <p className="text-muted-foreground text-base font-normal mb-0 p-0">{t("home.stats.description")}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-6">
                    <HoloCard
                        title={t("home.stats.apps.title")}
                        subtitle={t("home.stats.apps.description")}
                        icon={Smartphone}
                        value="3"
                    />
                    <HoloCard
                        title={t("home.stats.abitur.title")}
                        subtitle={t("home.stats.abitur.description")}
                        icon={GraduationCap}
                        value="2,4"
                    />
                    <HoloCard
                        title={t("home.stats.projects.title")}
                        subtitle={t("home.stats.projects.description")}
                        icon={Folder}
                        value={getPublicRepos()}
                    />
                    <HoloCard
                        title={t("home.stats.uptime.title")}
                        subtitle={t("home.stats.uptime.description")}
                        icon={Timer}
                        value={getUptime()}
                    />
                    <HoloCard
                        title={t("home.stats.active_years.title")}
                        subtitle={t("home.stats.active_years.description")}
                        icon={Calendar}
                        value={activeDays.toString()}
                    />
                    <HoloCard
                        title={t("home.stats.countries.title")}
                        subtitle={t("home.stats.countries.description")}
                        icon={Globe}
                        value="18"
                    /* 
                    Germany
                    China
                    Spain
                    France
                    Netherlands
                    Denmark
                    Austria
                    Switzerland
                    Italy
                    Slovenia
                    Croatia
                    Bosnia
                    Montenegro
                    Albania
                    Greece
                    North Macedonia 
                    Serbia 
                    Hungary
                    */
                    />
                </div>
            </div>
        </section >
    );
}