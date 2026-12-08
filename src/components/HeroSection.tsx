import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, MapPin, Sparkles, Utensils } from 'lucide-react';
import { BUSINESS_INFO, FOOD_IMAGES } from '../data/avenueData';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

const FLOATING_SHOWCASE = [
  {
    id: 'burgers',
    title: 'Burgers',
    subtitle: 'De Zingo · Big Bash',
    image: FOOD_IMAGES.burgers,
    delay: 0,
    yFloat: [-6, 6, -6],
    duration: 4.6,
  },
  {
    id: 'injected-broast',
    title: 'Injected Broast',
    subtitle: 'With Bun, Fries & Dip',
    image: FOOD_IMAGES.broast,
    delay: 0.12,
    yFloat: [6, -6, 6],
    duration: 5.2,
  },
  {
    id: 'pizza-deals',
    title: 'Pizza Deals',
    subtitle: 'Old School · Block Buster',
    image: FOOD_IMAGES.pizza,
    delay: 0.2,
    yFloat: [-5, 7, -5],
    duration: 5.6,
  },
  {
    id: 'french-fries',
    title: 'French Fries',
    subtitle: 'Loaded Cheesy & Mayo',
    image: FOOD_IMAGES.sidesFries,
    delay: 0.28,
    yFloat: [5, -7, 5],
    duration: 4.9,
  },
];

export function HeroSection() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0799AD] pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      {/* Subtle 3D Parallax Background Photograph + Contrast Scrim */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-12 opacity-30"
        aria-hidden="true"
      >
        <SmartImage
          src={FOOD_IMAGES.heroFeast}
          alt=""
          loading="eager"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#056D7C]/95 via-[#0799AD]/90 to-[#044D57]/95"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Brand Logo, Headline, Tagline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-6 flex items-center gap-4">
              <motion.div
                whileHover={{ rotateY: 12, scale: 1.04 }}
                transition={{ duration: 0.25 }}
                className="shrink-0 rounded-2xl bg-[#0799AD] p-1.5 shadow-xl ring-2 ring-[#FFCC27]"
              >
                <SmartImage
                  src={BUSINESS_INFO.logoPath}
                  alt="Avenue Cafe Official Logo"
                  loading="eager"
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24"
                />
              </motion.div>
              <div>
                <p className="text-xs font-bold tracking-widest text-[#FFCC27]">
                  {BUSINESS_INFO.description}
                </p>
                <p className="mt-1 text-sm font-medium text-white/90">
                  Canal Road, Burewala · Open {BUSINESS_INFO.openingHours}
                </p>
              </div>
            </div>

            <h1
              className="font-display font-black leading-[1.02] tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              WELCOME TO{' '}
              <span className="block text-[#FFCC27] drop-shadow-sm">
                AVENUE CAFE
              </span>
            </h1>

            <p className="font-display mt-4 text-xl font-extrabold tracking-wide text-[#FFCC27] sm:text-2xl">
              {BUSINESS_INFO.tagline}.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
              Enjoy delicious burgers, crispy broast, mouthwatering pizza, and
              your favorite food at Avenue Cafe, Burewala.
            </p>

            {/* Primary Hero Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('menu')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#DF482B] px-6 py-3 text-sm font-extrabold tracking-wide text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c93b20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27]"
              >
                <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">EXPLORE OUR MENU</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('special-deals')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FFCC27] px-6 py-3 text-sm font-extrabold tracking-wide text-[#07292E] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffe066] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">VIEW SPECIAL DEALS</span>
              </button>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-[#FFCC27]/80 bg-[#056D7C]/80 px-5 py-3 text-sm font-bold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFCC27] hover:text-[#07292E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">GET DIRECTIONS</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D Floating Food Showcase Grid */}
          <div className="lg:col-span-6">
            <div className="perspective-1000 grid grid-cols-2 gap-4 sm:gap-5">
              {FLOATING_SHOWCASE.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{
                    opacity: 1,
                    y: item.yFloat,
                  }}
                  transition={{
                    opacity: { duration: 0.45, delay: item.delay },
                    y: {
                      duration: item.duration,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      ease: 'easeInOut',
                      delay: item.delay,
                    },
                  }}
                >
                  <Tilt3DCard maxTilt={9}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="group relative block w-full overflow-hidden rounded-2xl border-2 border-[#FFCC27]/70 bg-[#056D7C] text-left shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <SmartImage
                          src={item.image}
                          alt={`${item.title} at Avenue Cafe`}
                          loading="eager"
                          fallbackTitle={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="bg-gradient-to-t from-[#042A30] via-[#042A30]/90 to-[#042A30]/75 px-3.5 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-extrabold text-[#FFCC27] sm:text-lg">
                            {item.title}
                          </span>
                          <ArrowDownRight
                            className="h-4 w-4 shrink-0 text-[#FFCC27] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 truncate text-xs font-medium text-white/85">
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  </Tilt3DCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
