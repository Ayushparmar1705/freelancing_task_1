import useSmoothScroll from '../hooks/useSmoothScroll';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

/**
 * Primary page shell wrapping shared header, main content, and shared footer with Lenis smooth scroll.
 */
export default function SiteLayout({ children, pageId }) {
  useSmoothScroll();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer pageId={pageId} />
    </div>
  );
}
