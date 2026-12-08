import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Eye, X } from 'lucide-react';
import { GALLERY_COLLECTIONS, ORIGINAL_MENU_SHEETS } from '../data/avenueData';
import { SmartImage } from './SmartImage';
import { Tilt3DCard } from './Tilt3DCard';

export function GallerySection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showOriginalMenus, setShowOriginalMenus] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    src: string;
    subtitle: string;
  } | null>(null);

  const displayedCollections =
    selectedFilter === 'all'
      ? GALLERY_COLLECTIONS
      : GALLERY_COLLECTIONS.filter((item) => item.id === selectedFilter);

  const scrollToCategory = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-t border-white/15 bg-[#056D7C] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 border-b border-[#FFCC27]/35 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FFCC27]">
              Visual Showcase · 10 Collections
            </p>
            <h2
              className="font-display mt-1 font-black tracking-tight text-white"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              FOOD <span className="text-[#FFCC27]">GALLERY</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85">
              Illustrative food photography representing every Avenue Cafe category.
              View our original printed menu graphics anytime.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#044F5A] p-1">
            <button
              type="button"
              onClick={() => setShowOriginalMenus(false)}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-2 text-xs font-extrabold transition-colors ${
                !showOriginalMenus
                  ? 'bg-[#FFCC27] text-[#07292E]'
                  : 'text-white hover:text-[#FFCC27]'
              }`}
            >
              Food Collections
            </button>
            <button
              type="button"
              onClick={() => setShowOriginalMenus(true)}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-2 text-xs font-extrabold transition-colors ${
                showOriginalMenus
                  ? 'bg-[#FFCC27] text-[#07292E]'
                  : 'text-white hover:text-[#FFCC27]'
              }`}
            >
              Original Menu Cards
            </button>
          </div>
        </motion.div>

        {!showOriginalMenus ? (
          <>
            {/* Collection Filter Strip */}
            <div className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => setSelectedFilter('all')}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                  selectedFilter === 'all'
                    ? 'bg-[#DF482B] text-white ring-2 ring-[#FFCC27]'
                    : 'bg-[#0799AD]/70 text-white hover:bg-[#0799AD]'
                }`}
              >
                All Collections (10)
              </button>
              {GALLERY_COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setSelectedFilter(col.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                    selectedFilter === col.id
                      ? 'bg-[#DF482B] text-white ring-2 ring-[#FFCC27]'
                      : 'bg-[#0799AD]/70 text-white hover:bg-[#0799AD]'
                  }`}
                >
                  {col.label}
                </button>
              ))}
            </div>

            {/* 10 Separate Visual Collections Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedCollections.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Tilt3DCard maxTilt={6} className="h-full">
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#FFCC27]/50 bg-[#0799AD] shadow-xl">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#044F5A]">
                        <SmartImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.label}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              title: item.label,
                              src: item.image,
                              subtitle: `${item.caption} (${item.highlightItems})`,
                            })
                          }
                          aria-label={`Preview ${item.label} photograph`}
                          className="absolute right-3 top-3 inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl bg-[#07292E]/80 text-[#FFCC27] opacity-90 backdrop-blur-sm transition-all hover:bg-[#FFCC27] hover:text-[#07292E] group-hover:opacity-100"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-display text-xl font-black text-[#FFCC27]">
                            {item.label}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                            {item.caption}
                          </p>
                          <p className="mt-2.5 text-xs font-bold text-[#FFCC27]/90">
                            {item.highlightItems}
                          </p>
                        </div>

                        <div className="mt-4 border-t border-white/20 pt-3">
                          <button
                            type="button"
                            onClick={() => scrollToCategory(item.targetSectionId)}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:text-[#FFCC27]"
                          >
                            <span>View {item.label} Menu</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.article>
              ))}
            </div>
          </>
        ) : (
          /* Original Restaurant Menu Images */
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ORIGINAL_MENU_SHEETS.map((sheet) => (
              <Tilt3DCard key={sheet.id} maxTilt={5}>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      title: sheet.title,
                      src: sheet.src,
                      subtitle: 'Original Avenue Cafe Menu Reference',
                    })
                  }
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border-2 border-[#FFCC27]/60 bg-[#044F5A] text-left shadow-xl transition-colors hover:border-[#FFCC27]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <SmartImage
                      src={sheet.src}
                      alt={sheet.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-sm font-extrabold text-[#FFCC27]">
                      {sheet.title}
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/80">
                      Tap to enlarge original menu
                    </p>
                  </div>
                </button>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-[#FFCC27] bg-[#056D7C] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                <div>
                  <h3 className="font-display text-lg font-black text-[#FFCC27]">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-xs text-white/85">{lightboxItem.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close image preview"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-[#DF482B] text-white hover:bg-[#FFCC27] hover:text-[#07292E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="max-h-[75vh] overflow-auto bg-[#042A30] p-3">
                <SmartImage
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
