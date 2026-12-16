import { useTranslation } from "react-i18next";
import FooterComponent from "../components/footer";
import HomeButton from '../components/home_button';

export default function LegalNoticePage() {
    const { t } = useTranslation();
    const pClassName = "body-text";

    return (
        <div className="flex flex-col min-h-screen justify-between">
            <div className="container mx-auto py-24 flex-1">
                <HomeButton></HomeButton>
                <p className="badge-text">{t("legal_notice.noticeUpdated")}</p>
                <h1>{t("pages.legal_notice")}</h1>
                <p className={pClassName}>{t("legal_notice.body")}</p>
                <h3>{t("legal_notice.responsibleTitle")}</h3>
                <h4>{t("legal_notice.responsibleNameLabel")}</h4>
                <p className={pClassName}>David Ernestus Wesch</p>
                <h4>{t("legal_notice.responsibleAddressLabel")}</h4>
                <p className={pClassName}>Wiesenweg 9, 69250 Schönau, Deutschland</p>
                <h4>{t("legal_notice.responsibleEmailLabel")}</h4>
                <p className={pClassName}>info@davidwesch.de</p>
            </div >
            <FooterComponent></FooterComponent>
        </div >
    );
}