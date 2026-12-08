import { useEffect, useState } from 'react';
import { DEAL_CATEGORIES, MENU_CATEGORIES } from '../data/avenueData';

const CATEGORY_NAV_ITEMS = [
  { id: 'special-deals', label: 'All Special Deals', isDeal: true },
  ...DEAL_CATEGORIES.map((d) => ({
    id: d.id,
    label: d.title,
    isDeal: true,
  })),
  ...MENU_CATEGORIES.map((c) => ({
    id: c.id,
    label: c.title,
    isDeal: false,
  })),
];

export function MenuNavigation() {
  const [activeId, setActiveId] = useState<string>('special-deals');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.05,
      }
    );

    CATEGORY_NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      id="menu"
      className="sticky top-16 z-30 border-y border-[#FFCC27]/35 bg-[#056D7C]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-6 lg:px-8">
        <nav
          aria-label="Menu Categories Navigation"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
        >
          {CATEGORY_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC27] ${
                  isActive
                    ? 'bg-[#FFCC27] text-[#07292E] shadow-md'
                    : item.isDeal
                    ? 'border border-[#DF482B] bg-[#DF482B]/90 text-white hover:bg-[#DF482B]'
                    : 'border border-white/20 bg-[#0799AD]/80 text-white hover:border-[#FFCC27] hover:text-[#FFCC27]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
