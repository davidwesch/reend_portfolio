import { Footer, FooterColumn, FooterLink } from "reend-components";
import { LanguageToggle } from "./language_toggle";
import { useTranslation } from "react-i18next";
import { githubSocialLink, instagramSocialLink, linkedinSocialLink, twitterSocialLink } from "../social_links";

export default function FooterComponent() {
    const { t } = useTranslation();
    return (<Footer
        brand="DAVID WESCH Portfolio"
        tagline="v1.0.0 · MIT License"
        copyright="© 2026 David Wesch. All rights reserved."
    >
        <FooterColumn title={t("footer-columns.social_media")}>
            <FooterLink href={linkedinSocialLink} external>LinkedIn</FooterLink>
            <FooterLink href={githubSocialLink} external>GitHub</FooterLink>
            <FooterLink href={twitterSocialLink} external>Twitter</FooterLink>
            <FooterLink href={instagramSocialLink} external>Instagram</FooterLink>
        </FooterColumn>
        <FooterColumn title={t("footer-columns.legal")}>
            <FooterLink href="/privacy-policy">{t("pages.privacy_policy")}</FooterLink>
            <FooterLink href="/legal-notice">{t("pages.legal_notice")}</FooterLink>
            <FooterLink href="/license">{t("pages.license")}</FooterLink>
        </FooterColumn>
        <FooterColumn title={t("footer-columns.language")}>
            <LanguageToggle></LanguageToggle>
        </FooterColumn>
    </Footer>);
}