import { motion } from 'motion/react';
import { Clock, MapPin, Wallet } from 'lucide-react';
import { BUSINESS_INFO, FOOD_IMAGES } from '../data/avenueData';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/15 bg-[#056D7C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Visual 3D Frame with Food Photography + Original Logo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <Tilt3DCard maxTilt={6}>
              <div className="relative overflow-hidden rounded-3xl border-2 border-[#FFCC27] bg-[#0799AD] shadow-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <SmartImage
                    src={FOOD_IMAGES.heroFeast}
                    alt="Avenue Cafe food selection showcase"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 bg-[#DF482B] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <SmartImage
                      src={BUSINESS_INFO.logoPath}
                      alt="Avenue Cafe Original Logo"
                      className="h-12 w-12 shrink-0 rounded-xl bg-[#0799AD] p-1 object-contain ring-1 ring-[#FFCC27]"
                    />
                    <div>
                      <p className="font-display text-base font-extrabold text-[#FFCC27]">
                        {BUSINESS_INFO.brandUpper}
                      </p>
                      <p className="text-xs font-semibold text-white/95">
                        {BUSINESS_INFO.additionalAddress}
                      </p>
                    </div>
                  </div>
                  <span className="hidden text-xs font-bold uppercase tracking-wider text-[#FFCC27] sm:inline">
                    {BUSINESS_INFO.locationShort}
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Editorial Story & Real Business Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
              {BUSINESS_INFO.description}
            </p>
            <h2
              className="font-display mt-2 font-black tracking-tight text-white"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', textWrap: 'balance' }}
            >
              ABOUT <span className="text-[#FFCC27]">AVENUE CAFE</span>
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-white/95 sm:text-lg">
              <p>
                Welcome to Avenue Cafe, your food destination on Canal Road,
                Burewala.
              </p>
              <p>
                Enjoy a variety of delicious food options, including burgers,
                injected broast, pizza deals, sandwiches, wraps, pasta, sides,
                and refreshing beverages.
              </p>
              <p>
                Our goal is to provide a welcoming place where friends and
                families can enjoy great food together.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
                    {BUSINESS_INFO.openingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                    Price Range
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
                    {BUSINESS_INFO.priceRange}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Canal Road, Burewala
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
