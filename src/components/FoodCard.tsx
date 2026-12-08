import { motion } from 'motion/react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../data/avenueData';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

interface StandardFoodCardProps {
  variant: 'standard';
  name: string;
  price: string;
  note?: string;
  image: string;
  imageAlt: string;
  index: number;
  onAddToInquiry: (title: string, price: string) => void;
  isAdded: boolean;
}

interface PortionFoodCardProps {
  variant: 'portion';
  name: string;
  halfPrice: string;
  fullPrice: string;
  image: string;
  imageAlt: string;
  index: number;
  onAddToInquiry: (title: string, price: string) => void;
  isAddedHalf: boolean;
  isAddedFull: boolean;
}

type FoodCardProps = StandardFoodCardProps | PortionFoodCardProps;

export function FoodCard(props: FoodCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.35,
        delay: Math.min(props.index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <Tilt3DCard maxTilt={5} className="h-full">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#FFCC27]/50 bg-[#DF482B] shadow-lg transition-shadow duration-200 hover:border-[#FFCC27] hover:shadow-2xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#056D7C]">
            <SmartImage
              src={props.image}
              alt={props.imageAlt}
              fallbackTitle={props.name}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#07292E]/70 to-transparent" />
          </div>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            {props.variant === 'standard' ? (
              <>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-lg font-extrabold leading-snug text-white">
                      {props.name}
                    </h4>
                  </div>
                  {props.note && (
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#FFCC27]">
                      {props.note}
                    </p>
                  )}
                  <p className="font-display mt-3 text-xl font-black text-[#FFCC27] tabular-nums">
                    {props.price}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-white/20 pt-3.5">
                  <a
                    href={buildWhatsAppInquiryUrl(props.name, props.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#FFCC27] px-3 py-2 text-xs font-extrabold text-[#07292E] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">WhatsApp Inquiry</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => props.onAddToInquiry(props.name, props.price)}
                    aria-label={`Select ${props.name} for WhatsApp inquiry`}
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#FFCC27] ${
                      props.isAdded
                        ? 'border-[#FFCC27] bg-[#07292E] text-[#FFCC27]'
                        : 'border-white/50 bg-[#BD381E] text-white hover:border-[#FFCC27] hover:bg-[#07292E]'
                    }`}
                  >
                    {props.isAdded ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="whitespace-nowrap">
                      {props.isAdded ? 'Added' : 'Select'}
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h4 className="font-display text-lg font-extrabold leading-snug text-white">
                    {props.name}
                  </h4>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#07292E]/45 p-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                        Half
                      </p>
                      <p className="font-display mt-0.5 text-lg font-black text-[#FFCC27] tabular-nums">
                        {props.halfPrice}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#07292E]/45 p-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                        Full
                      </p>
                      <p className="font-display mt-0.5 text-lg font-black text-[#FFCC27] tabular-nums">
                        {props.fullPrice}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/20 pt-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      props.onAddToInquiry(`${props.name} (Half)`, props.halfPrice)
                    }
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-[#FFCC27] ${
                      props.isAddedHalf
                        ? 'bg-[#07292E] text-[#FFCC27] ring-1 ring-[#FFCC27]'
                        : 'bg-[#FFCC27] text-[#07292E] hover:bg-white'
                    }`}
                  >
                    {props.isAddedHalf ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="whitespace-nowrap">Half</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      props.onAddToInquiry(`${props.name} (Full)`, props.fullPrice)
                    }
                    className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-[#FFCC27] ${
                      props.isAddedFull
                        ? 'bg-[#07292E] text-[#FFCC27] ring-1 ring-[#FFCC27]'
                        : 'bg-[#FFCC27] text-[#07292E] hover:bg-white'
                    }`}
                  >
                    {props.isAddedFull ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="whitespace-nowrap">Full</span>
                  </button>
                </div>

                <a
                  href={buildWhatsAppInquiryUrl(
                    `${props.name} (Half ${props.halfPrice} / Full ${props.fullPrice})`,
                    `${props.halfPrice} / ${props.fullPrice}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/40 bg-[#BD381E] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:border-[#FFCC27] hover:bg-[#07292E]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">WhatsApp Inquiry</span>
                </a>
              </>
            )}
          </div>
        </div>
      </Tilt3DCard>
    </motion.article>
  );
}
