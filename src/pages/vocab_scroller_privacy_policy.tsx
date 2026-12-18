import { useTranslation } from "react-i18next";
import HomeButton from "../components/home_button";
import FooterComponent from "../components/footer";

export default function VocabScrollerPrivacyPolicy() {
    const { t } = useTranslation();
    const pClassName = "body-text";
    return (
        <div className="container mx-auto px-6 relative z-10 py-16">
            <HomeButton></HomeButton>

            <div>
                <p className="badge-text">{t("vocab_scroller.privacy_policy.subheading")}</p>

                <h1>{t("vocab_scroller.privacy_policy.heading")}</h1>

                <h3>{t("vocab_scroller.privacy_policy.summary_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.summary")}</p>

                <h3>{t("vocab_scroller.privacy_policy.responsibility_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.responsibility")}</p>

                <h3>{t("vocab_scroller.privacy_policy.data_processed_heading")}</h3>

                <h4>{t("vocab_scroller.privacy_policy.data_device_heading")}</h4>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.data_device")}</p>

                <h4>{t("vocab_scroller.privacy_policy.data_download_heading")}</h4>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.data_download")}</p>

                <h4>{t("vocab_scroller.privacy_policy.data_server_logs_heading")}</h4>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.data_server_logs")}</p>

                <h4>{t("vocab_scroller.privacy_policy.data_app_stores_heading")}</h4>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.data_app_stores")}</p>

                <h4>{t("vocab_scroller.privacy_policy.data_not_collected_heading")}</h4>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.data_not_collected")}</p>

                <h3>{t("vocab_scroller.privacy_policy.purposes_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.purposes")}</p>

                <h3>{t("vocab_scroller.privacy_policy.recipients_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.recipients")}</p>

                <h3>{t("vocab_scroller.privacy_policy.transfers_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.transfers")}</p>

                <h3>{t("vocab_scroller.privacy_policy.retention_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.retention")}</p>

                <h3>{t("vocab_scroller.privacy_policy.provision_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.provision")}</p>

                <h3>{t("vocab_scroller.privacy_policy.cookies_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.cookies")}</p>

                <h3>{t("vocab_scroller.privacy_policy.children_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.children")}</p>

                <h3>{t("vocab_scroller.privacy_policy.rights_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.rights")}</p>

                <h3>{t("vocab_scroller.privacy_policy.us_states_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.us_states")}</p>

                <h3>{t("vocab_scroller.privacy_policy.security_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.security")}</p>

                <h3>{t("vocab_scroller.privacy_policy.changes_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.changes")}</p>

                <h3>{t("vocab_scroller.privacy_policy.contact_heading")}</h3>
                <p className={pClassName}>{t("vocab_scroller.privacy_policy.contact")}</p>

            </div>

            <FooterComponent></FooterComponent>
        </div>
    );
}