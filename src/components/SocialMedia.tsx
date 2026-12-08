import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/avenueData';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.2-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.5v8h3.5z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function SocialMedia() {
  return (
    <section className="border-t border-white/15 bg-[#056D7C] py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
            Connect With Us
          </p>
          <h2
            className="font-display mt-2 font-black tracking-tight text-white"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            FOLLOW US ON <span className="text-[#FFCC27]">SOCIAL MEDIA</span>
          </h2>
          <p className="font-display mt-3 text-xl font-extrabold text-[#FFCC27] sm:text-2xl">
            {BUSINESS_INFO.socialHandle}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#0799AD]/85 p-5 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#07292E] text-[#FFCC27]">
                <FacebookIcon />
              </div>
              <p className="font-display mt-3 text-base font-extrabold text-white">
                Facebook
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#FFCC27]">
                {BUSINESS_INFO.socialHandle}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#0799AD]/85 p-5 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#07292E] text-[#FFCC27]">
                <TikTokIcon />
              </div>
              <p className="font-display mt-3 text-base font-extrabold text-white">
                TikTok
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#FFCC27]">
                {BUSINESS_INFO.socialHandle}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#0799AD]/85 p-5 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#07292E] text-[#FFCC27]">
                <InstagramIcon />
              </div>
              <p className="font-display mt-3 text-base font-extrabold text-white">
                Instagram
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#FFCC27]">
                {BUSINESS_INFO.socialHandle}
              </p>
            </div>

            <a
              href={BUSINESS_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center rounded-2xl border-2 border-[#FFCC27] bg-[#DF482B] p-5 shadow-lg transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFCC27] text-[#07292E] transition-colors group-hover:bg-white">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-display mt-3 text-base font-extrabold text-white">
                WhatsApp
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#FFCC27]">
                {BUSINESS_INFO.phones[0].display}
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
