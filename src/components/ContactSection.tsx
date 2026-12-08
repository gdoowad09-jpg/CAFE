import { motion } from 'motion/react';
import { Clock, Globe, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/avenueData';
import { MapSection } from './MapSection';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/15 bg-[#0799AD] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
            Canal Road · Burewala
          </p>
          <h2
            className="font-display mt-2 font-black tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            VISIT <span className="text-[#FFCC27]">AVENUE CAFE</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Details & Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border-2 border-[#FFCC27] bg-[#DF482B] p-6 shadow-2xl sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-black text-[#FFCC27]">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-white/90">
                {BUSINESS_INFO.additionalAddress}
              </p>

              <dl className="mt-6 space-y-5 text-sm text-white sm:text-base">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium leading-relaxed">
                      {BUSINESS_INFO.fullAddress}
                    </dd>
                    <dd className="mt-1 text-xs font-bold text-[#FFCC27]/90">
                      Google Maps Plus Code: {BUSINESS_INFO.plusCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                      Phone Numbers
                    </dt>
                    <dd className="mt-1 flex flex-col gap-1 font-bold tabular-nums">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.tel}
                          className="inline-flex items-center gap-2 text-white underline decoration-[#FFCC27]/60 underline-offset-4 transition-colors hover:text-[#FFCC27]"
                        >
                          <span>{phone.display}</span>
                          <span className="text-xs font-medium text-white/80">
                            ({phone.intl})
                          </span>
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 font-bold tabular-nums">
                      {BUSINESS_INFO.openingHours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-1 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                      Website
                    </dt>
                    <dd className="mt-0.5 font-bold">
                      <a
                        href={BUSINESS_INFO.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline decoration-[#FFCC27]/60 underline-offset-4 transition-colors hover:text-[#FFCC27]"
                      >
                        {BUSINESS_INFO.websiteDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* 4 Functional Contact Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/25 pt-6 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.phones[0].tel}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#FFCC27] px-4 py-2.5 text-sm font-extrabold text-[#07292E] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">CALL NOW</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#07292E] px-4 py-2.5 text-sm font-extrabold text-[#FFCC27] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#056D7C]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">WHATSAPP</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-[#FFCC27] bg-[#BD381E] px-4 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-[#FFCC27] hover:text-[#07292E]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">GET DIRECTIONS</span>
              </a>

              <a
                href={BUSINESS_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-white/60 bg-[#BD381E] px-4 py-2.5 text-sm font-extrabold text-white transition-colors hover:border-[#FFCC27] hover:bg-white hover:text-[#07292E]"
              >
                <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">VISIT WEBSITE</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <MapSection />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
