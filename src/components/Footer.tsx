import { BUSINESS_INFO } from '../data/avenueData';
import { SmartImage } from './SmartImage';

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t-2 border-[#FFCC27]/50 bg-[#043F48] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <SmartImage
                src={BUSINESS_INFO.logoPath}
                alt="Avenue Cafe Original Logo"
                className="h-16 w-16 shrink-0 rounded-xl bg-[#0799AD] p-1 object-contain ring-2 ring-[#FFCC27]"
              />
              <div>
                <p className="font-display text-2xl font-black tracking-tight text-[#FFCC27]">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs font-extrabold tracking-wider text-white/90">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/85">
              {BUSINESS_INFO.description}
            </p>
            <p className="mt-2 text-xs font-bold text-[#FFCC27]">
              Social Media: {BUSINESS_INFO.socialHandle} (Facebook · TikTok · Instagram · WhatsApp)
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FFCC27]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('menu')}
                  className="text-white/90 transition-colors hover:text-[#FFCC27]"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('special-deals')}
                  className="text-white/90 transition-colors hover:text-[#FFCC27]"
                >
                  Special Deals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="text-white/90 transition-colors hover:text-[#FFCC27]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="text-white/90 transition-colors hover:text-[#FFCC27]"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-5">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest text-[#FFCC27]">
              Visit &amp; Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-white/90">
              <p>
                <span className="font-bold text-[#FFCC27]">Address: </span>
                {BUSINESS_INFO.fullAddress}
              </p>
              <p>
                <span className="font-bold text-[#FFCC27]">Opening Hours: </span>
                <span className="tabular-nums">{BUSINESS_INFO.openingHours}</span>
              </p>
              <p className="tabular-nums">
                <span className="font-bold text-[#FFCC27]">Phone: </span>
                <a
                  href={BUSINESS_INFO.phones[0].tel}
                  className="underline decoration-[#FFCC27]/50 underline-offset-4 hover:text-[#FFCC27]"
                >
                  {BUSINESS_INFO.phones[0].display}
                </a>
                {' · '}
                <a
                  href={BUSINESS_INFO.phones[1].tel}
                  className="underline decoration-[#FFCC27]/50 underline-offset-4 hover:text-[#FFCC27]"
                >
                  {BUSINESS_INFO.phones[1].display}
                </a>
              </p>
              <p>
                <span className="font-bold text-[#FFCC27]">Website: </span>
                <a
                  href={BUSINESS_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#FFCC27]/50 underline-offset-4 hover:text-[#FFCC27]"
                >
                  {BUSINESS_INFO.websiteDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs font-semibold text-white/80">
          © 2026 Avenue Cafe. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
