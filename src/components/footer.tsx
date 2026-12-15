import { Footer, FooterColumn, FooterLink } from "reend-components";
import { LanguageToggle } from "./language_toggle";

export default function FooterComponent() {
    return (<Footer
        brand="DAVID WESCH Portfolio"
        tagline="v1.0.0 · MIT License"
        copyright="© 2026 David Wesch. All rights reserved."
    >
        <FooterColumn title="Social Media">
            <FooterLink href="#" external>Discord</FooterLink>
            <FooterLink href="#" external>GitHub</FooterLink>
            <FooterLink href="#" external>Twitter</FooterLink>
        </FooterColumn>
        <FooterColumn title="Legal">
            <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink href="/legal-notice">Terms of Service</FooterLink>
            <FooterLink href="#">MIT License</FooterLink>
        </FooterColumn>
        <FooterColumn title="Language">
            <LanguageToggle></LanguageToggle>
        </FooterColumn>
    </Footer>);
}