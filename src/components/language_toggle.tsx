import { useTranslation } from 'react-i18next';
import { Button } from 'reend-components';

interface LanguageButtonProps {
    language: string;
    currentLang: string;
    setLanguage: (lang: string) => void;
}

export function LanguageToggle() {
    const { i18n } = useTranslation();
    const currentLang = i18n.resolvedLanguage?.startsWith('de') ? 'de' : 'en';

    const setLanguage = (lang: string) => {
        void i18n.changeLanguage(lang);
    };

    return (
        <div>
            <LanguageButton
                language='de'
                currentLang={currentLang}
                setLanguage={setLanguage}
            />
            <LanguageButton
                language='en'
                currentLang={currentLang}
                setLanguage={setLanguage}
            />
        </div>
    );
}

function LanguageButton({ language, currentLang, setLanguage }: LanguageButtonProps) {
    return (
        <Button
            size={'xs'}
            variant={currentLang == language ? 'icon' : 'ghost'}
            onClick={() => setLanguage(language)}>
            {language.toUpperCase()}
        </Button>
    );
}