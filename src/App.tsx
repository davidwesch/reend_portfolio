import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css'
import HomePage from './pages/homepage';
import PrivacyPolicyPage from './pages/privacy_policy';
import LegalNoticePage from './pages/legal_notice';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/legal-notice" element={<LegalNoticePage />} />
      </Routes>
    </BrowserRouter>
  );
}