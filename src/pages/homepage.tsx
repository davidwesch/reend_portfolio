import FooterComponent from "../components/footer";
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from "../components/language_toggle";

export default function HomePage() {

    const { t } = useTranslation();


    return (<><section style={{ minHeight: '80vh' }} className="relative flex items-center bg-surface-1 overflow-hidden">
        <div className="absolute inset-0 scanline-overlay pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
            <p className="font-display text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                ◆ {t('home.header.label')}
            </p>
            <h1 className="font-display text-6xl font-black uppercase tracking-tight text-foreground mb-6">
                DAVID WESCH
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-8">
                {t('home.header.subtitle')}
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 font-display font-bold uppercase tracking-[0.1em]">
                {t('home.header.button')} ◆
            </button>
        </div>
    </section><section className="relative flex items-center bg-surface-1 overflow-hidden">
            <div className="absolute inset-0 scanline-overlay pointer-events-none" />
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <p className="font-display text-xs tracking-[0.3em] text-primary mb-4 uppercase">
                    ◆ ENDFIELD SYSTEM v2.4.1
                </p>
                <h1 className="font-display text-6xl font-black uppercase tracking-tight text-foreground mb-6">
                    DAVID WESCH
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl mb-8">
                    {t('home.header.subtitle')}
                </p>
                <button
                    className="bg-primary text-primary-foreground px-8 py-3 font-display font-bold uppercase tracking-[0.1em]">
                    INITIALIZE SYSTEM ◆
                </button>
            </div>
        </section><FooterComponent></FooterComponent></>);
}