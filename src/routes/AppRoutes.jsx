import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from '../pages/Home/HomePage';
import AboutPage from '../pages/About/AboutPage';
import ServicesPage from '../pages/Services/ServicesPage';
import ContactPage from '../pages/Contact/ContactPage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';
import TeamPage from '../pages/Team/TeamPage';
import DevelopmentPage from '../pages/Team/Development/DevelopmentPage';
import DesignPage from '../pages/Team/Design/DesignPage';
import MarketingPage from '../pages/Team/Marketing/MarketingPage';
import AIAutomationPage from '../pages/Team/AIAutomation/AIAutomationPage';
import BusinessOpsPage from '../pages/Team/BusinessOps/BusinessOpsPage';
import AdminSupportPage from '../pages/Team/AdminSupport/AdminSupportPage';



// Scroll to top on every route change
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollReset />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/development" element={<DevelopmentPage />} />
        <Route path="/team/design" element={<DesignPage />} />
        <Route path="/team/marketing" element={<MarketingPage />} />
        <Route path="/team/ai-automation" element={<AIAutomationPage />} />
        <Route path="/team/business-ops" element={<BusinessOpsPage />} />
        <Route path="/team/admin-support" element={<AdminSupportPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
