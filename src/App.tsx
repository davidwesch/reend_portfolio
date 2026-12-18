import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css'
import HomePage from './pages/homepage';
import PrivacyPolicyPage from './pages/privacy_policy';
import LegalNoticePage from './pages/legal_notice';
import "./i18n"; // Import the i18n configuration
import LicensePage from './pages/license';
import VocabScrollerPrivacyPolicy from './pages/vocab_scroller_privacy_policy';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/legal-notice" element={<LegalNoticePage />} />
        <Route path="/license" element={<LicensePage />} />
        <Route path="/vocab-scroller/privacy-policy" element={<VocabScrollerPrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}