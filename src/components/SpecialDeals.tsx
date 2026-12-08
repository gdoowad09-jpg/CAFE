import { motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { DEAL_CATEGORIES } from '../data/avenueData';
import { DealCard } from './DealCard';

interface SpecialDealsProps {
  onAddToInquiry: (title: string, price: string) => void;
  selectedTitles: Set<string>;
}

export function SpecialDeals({ onAddToInquiry, selectedTitles }: SpecialDealsProps) {
  return (
    <section
      id="special-deals"
      className="scroll-mt-28 bg-[#0799AD] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span>Value Combos · Burewala</span>
          </div>
          <h2
            className="font-display mt-2 font-black tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', textWrap: 'balance' }}
          >
            SPECIAL <span className="text-[#FFCC27]">DEALS</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-white/90 sm:text-base">
            Three signature deal collections combining our Burgers, Old School
            &amp; Block Buster Pizzas, and Injected Broast.
          </p>
        </motion.div>

        {/* Three Separate Deal Categories */}
        <div className="space-y-14">
          {DEAL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              id={category.id}
              className="scroll-mt-32 rounded-3xl border border-white/20 bg-[#056D7C]/75 p-5 shadow-xl sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#FFCC27]/35 pb-4">
                <h3 className="font-display text-2xl font-black tracking-wide text-[#FFCC27] sm:text-3xl">
                  {category.title}
                </h3>
                <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                  {category.deals.length} Deals Available
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {category.deals.map((deal, idx) => {
                  const key = `${category.title} - ${deal.dealNumber}`;
                  return (
                    <DealCard
                      key={deal.id}
                      categoryTitle={category.title}
                      deal={deal}
                      index={idx}
                      onAddToInquiry={onAddToInquiry}
                      isAdded={selectedTitles.has(key)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
