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
            <h3>{t("privacy_policy.responsibleTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.responsibleText")}</p>
            <h3>{t("privacy_policy.generalTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.generalText")}</p>
            <h3>{t("privacy_policy.hostingTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.hostingText")}</p>
            <h3>{t("privacy_policy.analyticsTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.analyticsText")}</p>
            <h3>{t("privacy_policy.linksTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.linksText")}</p>
            <h3>{t("privacy_policy.rightsTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.rightsText")}</p>
            <h3>{t("privacy_policy.complaintTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.complaintText")}</p>
            <h3>{t("privacy_policy.changesTitle")}</h3>
            <p className={pClassName}>{t("privacy_policy.changesText")}</p>
            <FooterComponent></FooterComponent>
        </div>
    );
}