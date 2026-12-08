import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/avenueData';

export interface InquiryEntry {
  title: string;
  price: string;
  quantity: number;
}

interface WhatsAppInquiryDrawerProps {
  items: InquiryEntry[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemove: (title: string) => void;
  onClear: () => void;
}

export function WhatsAppInquiryDrawer({
  items,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
}: WhatsAppInquiryDrawerProps) {
  if (items.length === 0) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const lines = items.map(
    (item) => `• ${item.quantity} × ${item.title} (${item.price})`
  );
  const fullMessage = `Assalam-o-Alaikum Avenue Cafe! I would like to inquire about these items:\n${lines.join(
    '\n'
  )}\n\nPlease share availability.`;
  const whatsappUrl = `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    fullMessage
  )}`;

  return (
    <>
      {/* Compact Floating Trigger Bar */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl border-2 border-[#FFCC27] bg-[#DF482B] px-4 py-2.5 text-sm font-extrabold text-white shadow-2xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#FFCC27]"
        >
          <MessageCircle className="h-5 w-5 shrink-0 text-[#FFCC27]" aria-hidden="true" />
          <span>WhatsApp Inquiry List</span>
          <span className="rounded-lg bg-[#FFCC27] px-2 py-0.5 text-xs font-black text-[#07292E] tabular-nums">
            {totalCount}
          </span>
        </button>
      </div>

      {/* Slide-Over Inquiry Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp Inquiry List"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l-2 border-[#FFCC27] bg-[#056D7C] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 bg-[#044F5A] px-5 py-4">
                <div>
                  <h3 className="font-display text-lg font-black text-[#FFCC27]">
                    WhatsApp Inquiry List
                  </h3>
                  <p className="text-xs text-white/85">
                    Review your selected items and send via WhatsApp
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inquiry drawer"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-[#DF482B] text-white hover:bg-[#FFCC27] hover:text-[#07292E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-[#0799AD]/80 p-3.5"
                  >
                    <div>
                      <p className="font-display text-sm font-extrabold text-white">
                        {item.quantity} × {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#FFCC27] tabular-nums">
                        {item.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.title)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg bg-[#DF482B] text-white hover:bg-white hover:text-[#07292E]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/15 bg-[#044F5A] p-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#FFCC27] px-5 py-3 text-sm font-extrabold text-[#07292E] shadow-lg transition-colors hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Inquiry on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onClear}
                  className="mt-2.5 w-full py-2 text-xs font-bold text-white/80 underline-offset-4 hover:text-[#FFCC27] hover:underline"
                >
                  Clear Selected Items
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
