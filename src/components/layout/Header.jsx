import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Container from '../ui/Container';
import PillButton from '../ui/PillButton';
import BrandLogo from '../ui/BrandLogo';

/**
 * Shared floating site header with desktop navigation and accessible Framer Motion mobile drawer.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [activeHref, setActiveHref] = useState('/');
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (location.pathname.startsWith('/experiences')) {
      setActiveHref('/experiences');
    } else if (location.pathname.startsWith('/destinations')) {
      setActiveHref('/destinations');
    } else if (location.pathname.startsWith('/packages')) {
      setActiveHref('/packages');
    } else if (location.pathname.startsWith('/blogs')) {
      setActiveHref('/blogs');
    } else if (location.pathname.startsWith('/contact')) {
      setActiveHref('/contact');
    } else if (location.hash) {
      setActiveHref(location.hash);
    } else {
      setActiveHref('/');
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      firstMobileLinkRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = (href) => {
    const base =
      'inline-block rounded-full px-[12px] py-[4px] m-0 text-[14px] font-normal leading-[1.5em] text-muted no-underline transition-[background-color,border-radius,color] duration-[400ms] min-[576px]:text-[15px] min-[992px]:text-[16px] hover:bg-background hover:text-ink focus-visible:bg-background focus-visible:text-ink';
    return activeHref === href ? `${base} bg-background` : `${base} bg-transparent`;
  };

  const handleNavClick = (href, shouldClose = false) => {
    setActiveHref(href);
    if (shouldClose) closeMenu();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[99] w-full" data-section-id="shared-header">
      <Container>
        <div className="relative mx-auto my-[12px] flex w-auto max-w-[1360px] items-center justify-between rounded-sm bg-surface-alt py-[12px] pl-[20px] pr-[12px] min-[576px]:my-[16px] min-[576px]:py-[16px] min-[576px]:pl-[28px] min-[576px]:pr-[16px]">
          <Link
            to="/"
            className="inline-flex h-[24px] shrink-0 items-center text-accent no-underline"
            aria-label="Solara Travels Home"
            onClick={() => handleNavClick('/')}
          >
            <BrandLogo editableId="shared-header-brand-name" />
          </Link>

          <nav className="hidden min-[992px]:block" aria-label="Primary navigation">
            <ul className="m-0 flex list-none items-center gap-x-0 gap-y-[20px] p-0">
              <li>
                <Link
                  to="/"
                  className={navLinkClass('/')}
                  onClick={() => handleNavClick('/')}
                >
                  <span data-editable="shared-header-nav-home">Home</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/experiences"
                  className={navLinkClass('/experiences')}
                  onClick={() => handleNavClick('/experiences')}
                >
                  <span data-editable="shared-header-nav-experiences">Experiences</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/destinations"
                  className={navLinkClass('/destinations')}
                  onClick={() => handleNavClick('/destinations')}
                >
                  <span data-editable="shared-header-nav-destinations">Destinations</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/packages"
                  className={navLinkClass('/packages')}
                  onClick={() => handleNavClick('/packages')}
                >
                  <span data-editable="shared-header-nav-packages">Packages</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/blogs"
                  className={navLinkClass('/blogs')}
                  onClick={() => handleNavClick('/blogs')}
                >
                  <span data-editable="shared-header-nav-blog">Blog</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={navLinkClass('/contact')}
                  onClick={() => handleNavClick('/contact')}
                >
                  <span data-editable="shared-header-nav-contact">Contact</span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-[12px]">
            <PillButton href="/packages" className="hidden min-[992px]:inline-flex">
              <span data-editable="shared-header-cta-label">Plan Your Trip</span>
            </PillButton>

            <button
              ref={toggleBtnRef}
              type="button"
              className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border-0 bg-accent p-[8px] text-background min-[992px]:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[20px] w-[20px]"
                  aria-hidden="true"
                >
                  <path
                    d="M6 18L18 6M6 6L18 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[20px] w-[20px]"
                  aria-hidden="true"
                >
                  <path
                    d="M3.75 6.75H20.25M3.75 12H20.25M3.75 17.25H20.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-navigation-drawer"
                role="dialog"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="absolute inset-x-0 top-full mt-[10px] flex h-[436px] flex-col items-center justify-center gap-y-[24px] rounded-sm bg-surface-alt px-[20px] py-[24px] min-[992px]:hidden"
              >
                <ul className="m-0 flex list-none flex-col items-center gap-y-[24px] p-0">
                  <li>
                    <Link
                      ref={firstMobileLinkRef}
                      to="/"
                      className={navLinkClass('/')}
                      onClick={() => handleNavClick('/', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-home">Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/experiences"
                      className={navLinkClass('/experiences')}
                      onClick={() => handleNavClick('/experiences', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-experiences">Experiences</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/destinations"
                      className={navLinkClass('/destinations')}
                      onClick={() => handleNavClick('/destinations', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-destinations">Destinations</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/packages"
                      className={navLinkClass('/packages')}
                      onClick={() => handleNavClick('/packages', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-packages">Packages</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blogs"
                      className={navLinkClass('/blogs')}
                      onClick={() => handleNavClick('/blogs', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-blog">Blog</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className={navLinkClass('/contact')}
                      onClick={() => handleNavClick('/contact', true)}
                    >
                      <span data-editable="shared-header-mobile-nav-contact">Contact</span>
                    </Link>
                  </li>
                </ul>
                <PillButton href="/packages" onClick={closeMenu}>
                  <span data-editable="shared-header-mobile-cta-label">Plan Your Trip</span>
                </PillButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </header>
  );
}
