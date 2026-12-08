import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/avenueData';
import { SmartImage } from './SmartImage';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Special Deals', href: '#special-deals' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#056D7C]/95 shadow-lg backdrop-blur-md border-b border-[#FFCC27]/30'
          : 'bg-[#0799AD]/95 border-b border-white/15'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo & Single-Line Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFCC27]"
        >
          <SmartImage
            src={BUSINESS_INFO.logoPath}
            alt="Avenue Cafe Original Logo"
            loading="eager"
            className="h-11 w-11 shrink-0 rounded-lg object-contain"
          />
          <span className="font-display whitespace-nowrap text-xl font-black tracking-tight text-[#FFCC27]">
            AVENUE CAFE
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-semibold text-white transition-colors hover:text-[#FFCC27] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFCC27]"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#FFCC27] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Highlighted Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#menu"
            onClick={(e) => handleLinkClick(e, '#menu')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#DF482B] px-4 py-2 text-xs font-extrabold tracking-wide text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFCC27] hover:text-[#07292E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27] sm:inline-flex"
          >
            VIEW MENU
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/25 bg-[#056D7C] text-white transition-colors hover:border-[#FFCC27] hover:text-[#FFCC27] focus-visible:outline-2 focus-visible:outline-[#FFCC27] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile Navigation"
            className="border-t border-white/15 bg-[#056D7C] px-4 pb-5 pt-3 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-white transition-colors hover:bg-[#0799AD] hover:text-[#FFCC27]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#menu"
                onClick={(e) => handleLinkClick(e, '#menu')}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#DF482B] px-4 py-2.5 text-sm font-extrabold tracking-wide text-white shadow-md transition-colors hover:bg-[#FFCC27] hover:text-[#07292E]"
              >
                VIEW MENU
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
