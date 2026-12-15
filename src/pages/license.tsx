import { useTranslation } from "react-i18next";
import HomeButton from "../components/home_button";
import FooterComponent from "../components/footer";

export default function LicensePage() {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col min-h-screen justify-between">
            <div className="container mx-auto px-6 py-12">
                <HomeButton></HomeButton>
                <h1>{t("pages.license")}</h1>
                <pre className="whitespace-pre-wrap">{t("license.body")}</pre>
                <FooterComponent></FooterComponent>
            </div>
        </div>
    );
}