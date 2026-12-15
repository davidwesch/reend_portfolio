import { useTranslation } from "react-i18next";
import FooterComponent from "../components/footer";
import HomeButton from "../components/home_button";

export default function PrivacyPolicyPage() {
    const { t } = useTranslation();
    const pClassName = "body-text";
    return (
        <div className="container mx-auto px-6 py-12">
            <HomeButton></HomeButton>
            <p className="badge-text">{t("privacy_policy.policyUpdated")}</p>
            <h1>{t("pages.privacy_policy")}</h1>
            <h2>{t("privacy_policy.responsibleTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.responsibleText")}</p>
            <h2>{t("privacy_policy.generalTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.generalText")}</p>
            <h2>{t("privacy_policy.hostingTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.hostingText")}</p>
            <h2>{t("privacy_policy.analyticsTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.analyticsText")}</p>
            <h2>{t("privacy_policy.linksTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.linksText")}</p>
            <h2>{t("privacy_policy.rightsTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.rightsText")}</p>
            <h2>{t("privacy_policy.complaintTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.complaintText")}</p>
            <h2>{t("privacy_policy.changesTitle")}</h2>
            <p className={pClassName}>{t("privacy_policy.changesText")}</p>
            <FooterComponent></FooterComponent>
        </div>
    );
}