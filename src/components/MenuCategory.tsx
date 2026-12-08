import { motion } from 'motion/react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { MenuCategoryData, buildWhatsAppInquiryUrl } from '../data/avenueData';
import { FoodCard } from './FoodCard';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

interface MenuCategoryProps {
  category: MenuCategoryData;
  categoryIndex: number;
  onAddToInquiry: (title: string, price: string) => void;
  selectedTitles: Set<string>;
}

export function MenuCategory({
  category,
  categoryIndex,
  onAddToInquiry,
  selectedTitles,
}: MenuCategoryProps) {
  const isAlternateBg = categoryIndex % 2 === 0;

  return (
    <section
      id={category.id}
      className={`scroll-mt-32 border-t border-white/15 py-14 sm:py-16 ${
        isAlternateBg ? 'bg-[#056D7C]' : 'bg-[#0799AD]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col justify-between gap-3 border-b border-[#FFCC27]/40 pb-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27] tabular-nums">
              {String(categoryIndex + 1).padStart(2, '0')}. Avenue Cafe Menu
            </p>
            <h3 className="font-display mt-1 text-3xl font-black tracking-tight text-white sm:text-4xl">
              {category.title}
            </h3>
          </div>
          {category.description && (
            <p className="text-sm font-semibold text-[#FFCC27] sm:text-base">
              {category.description}
            </p>
          )}
        </motion.div>

        {/* Standard & Beverage Categories */}
        {(category.type === 'standard' || category.type === 'beverage') &&
          category.standardItems && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {category.standardItems.map((item, idx) => (
                <FoodCard
                  key={item.id}
                  variant="standard"
                  name={item.name}
                  price={item.price}
                  note={item.note}
                  image={item.image}
                  imageAlt={item.imageAlt}
                  index={idx}
                  onAddToInquiry={onAddToInquiry}
                  isAdded={selectedTitles.has(item.name)}
                />
              ))}
            </div>
          )}

        {/* Portion Category (Pasta: Half & Full) */}
        {category.type === 'portion' && category.portionItems && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {category.portionItems.map((item, idx) => (
              <FoodCard
                key={item.id}
                variant="portion"
                name={item.name}
                halfPrice={item.halfPrice}
                fullPrice={item.fullPrice}
                image={item.image}
                imageAlt={item.imageAlt}
                index={idx}
                onAddToInquiry={onAddToInquiry}
                isAddedHalf={selectedTitles.has(`${item.name} (Half)`)}
                isAddedFull={selectedTitles.has(`${item.name} (Full)`)}
              />
            ))}
          </div>
        )}

        {/* Special Combo Category (Finger Fish Seasonal) */}
        {category.type === 'combo' && category.comboItem && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-4xl"
          >
            <Tilt3DCard maxTilt={5}>
              <div className="grid grid-cols-1 overflow-hidden rounded-3xl border-2 border-[#FFCC27] bg-[#DF482B] shadow-2xl md:grid-cols-12">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#056D7C] md:col-span-5 md:aspect-auto md:h-full">
                  <SmartImage
                    src={category.comboItem.image}
                    alt={category.comboItem.imageAlt}
                    fallbackTitle={category.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
                      Status: {category.comboItem.status}
                    </p>
                    <h4 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
                      {category.title}
                    </h4>
                    <ul className="mt-4 space-y-2 text-base font-semibold text-white">
                      {category.comboItem.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-[#FFCC27]"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="font-display mt-5 text-3xl font-black text-[#FFCC27] tabular-nums">
                      {category.comboItem.price}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/20 pt-4">
                    <a
                      href={buildWhatsAppInquiryUrl(
                        `${category.title} (${category.comboItem.includes.join(', ')})`,
                        category.comboItem.price
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FFCC27] px-5 py-2.5 text-sm font-extrabold text-[#07292E] transition-colors hover:bg-white"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">WhatsApp Inquiry</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onAddToInquiry(
                          category.comboItem!.name,
                          category.comboItem!.price
                        )
                      }
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 px-4 py-2.5 text-xs font-extrabold transition-colors ${
                        selectedTitles.has(category.comboItem.name)
                          ? 'border-[#FFCC27] bg-[#07292E] text-[#FFCC27]'
                          : 'border-white/60 bg-[#BD381E] text-white hover:border-[#FFCC27] hover:bg-[#07292E]'
                      }`}
                    >
                      {selectedTitles.has(category.comboItem.name) ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Select</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        )}
      </div>
    </section>
  );
}
