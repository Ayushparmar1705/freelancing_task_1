import { useLayoutEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { resetScrollToTop } from './hooks/useSmoothScroll';
import HomePage from './pages/HomePage';
import ExperiencesPage from './pages/ExperiencesPage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import PackagesPage from './pages/PackagesPage';
import PackageDetailPage from './pages/PackageDetailPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import ExperienceDetailPage from './pages/ExperienceDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Scrolls to the top of the page on route pathname changes.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;
    resetScrollToTop();
  }, [pathname, hash]);

  return null;
}

/**
 * Root application component with React Router composition.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/experiences/" element={<ExperiencesPage />} />
        <Route path="/destinations/" element={<DestinationsPage />} />
        <Route path="/destination/:slug" element={<DestinationDetailPage />} />
        <Route path="/packages/" element={<PackagesPage />} />
        <Route path="/packages/:slug" element={<PackageDetailPage />} />
        <Route path="/blogs/" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/find-trips/:slug" element={<ExperienceDetailPage />} />
        <Route path="/privacy-policy/" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions/" element={<TermsOfServicePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
