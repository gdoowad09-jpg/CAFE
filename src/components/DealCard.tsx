import { motion } from 'motion/react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { DealItem, buildWhatsAppInquiryUrl } from '../data/avenueData';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

interface DealCardProps {
  categoryTitle: string;
  deal: DealItem;
  index: number;
  onAddToInquiry?: (title: string, price: string) => void;
  isAdded?: boolean;
}

export function DealCard({
  categoryTitle,
  deal,
  index,
  onAddToInquiry,
  isAdded = false,
}: DealCardProps) {
  const fullTitle = `${categoryTitle} - ${deal.dealNumber}`;
  const whatsappUrl = buildWhatsAppInquiryUrl(
    `${fullTitle} (${deal.items.join(', ')})`,
    deal.price
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Tilt3DCard maxTilt={6} className="h-full">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#FFCC27] bg-[#DF482B] shadow-2xl">
          {/* Deal Photo + Price Ribbon */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#056D7C]">
            <SmartImage
              src={deal.image}
              alt={deal.imageAlt}
              fallbackTitle={fullTitle}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07292E]/85 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
              <span className="font-display text-2xl font-black tracking-wide text-[#FFCC27] drop-shadow">
                {deal.dealNumber}
              </span>
              <span className="font-display rounded-xl bg-[#FFCC27] px-3.5 py-1.5 text-xl font-black text-[#07292E] shadow-lg tabular-nums">
                {deal.price}
              </span>
            </div>
          </div>

          {/* Deal Included Items */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFCC27]">
                Includes
              </p>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-white sm:text-base">
                {deal.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFCC27]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/20 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FFCC27] px-4 py-2.5 text-sm font-extrabold text-[#07292E] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">WhatsApp Inquiry</span>
              </a>

              {onAddToInquiry && (
                <button
                  type="button"
                  onClick={() => onAddToInquiry(fullTitle, deal.price)}
                  aria-label={`Add ${fullTitle} to inquiry list`}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 px-3.5 py-2.5 text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27] ${
                    isAdded
                      ? 'border-[#FFCC27] bg-[#07292E] text-[#FFCC27]'
                      : 'border-white/60 bg-[#BD381E] text-white hover:border-[#FFCC27] hover:bg-[#07292E]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">Select</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </motion.article>
  );
}
