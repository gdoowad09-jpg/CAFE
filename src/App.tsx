import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { MENU_CATEGORIES } from './data/avenueData';
import { LoadingSplash } from './components/LoadingSplash';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuNavigation } from './components/MenuNavigation';
import { SpecialDeals } from './components/SpecialDeals';
import { MenuCategory } from './components/MenuCategory';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { SocialMedia } from './components/SocialMedia';
import { Footer } from './components/Footer';
import {
  InquiryEntry,
  WhatsAppInquiryDrawer,
} from './components/WhatsAppInquiryDrawer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [inquiryItems, setInquiryItems] = useState<InquiryEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  const selectedTitles = useMemo(
    () => new Set(inquiryItems.map((item) => item.title)),
    [inquiryItems]
  );

  const handleAddToInquiry = (title: string, price: string) => {
    setInquiryItems((prev) => {
      const existing = prev.find((item) => item.title === title);
      if (existing) {
        return prev.map((item) =>
          item.title === title
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { title, price, quantity: 1 }];
    });
  };

  const handleRemoveInquiry = (title: string) => {
    setInquiryItems((prev) => prev.filter((item) => item.title !== title));
  };

  const handleClearInquiry = () => {
    setInquiryItems([]);
    setDrawerOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <LoadingSplash visible={showSplash} />

      <div className="min-h-screen bg-[#0799AD] text-white">
        <Navbar />

        <main>
          <HeroSection />

          {/* Menu Navigation + Special Deals FIRST + 9 Food Categories */}
          <MenuNavigation />

          <SpecialDeals
            onAddToInquiry={handleAddToInquiry}
            selectedTitles={selectedTitles}
          />

          <div>
            {MENU_CATEGORIES.map((category, idx) => (
              <MenuCategory
                key={category.id}
                category={category}
                categoryIndex={idx}
                onAddToInquiry={handleAddToInquiry}
                selectedTitles={selectedTitles}
              />
            ))}
          </div>

          <GallerySection />

          <AboutSection />

          <ContactSection />

          <SocialMedia />
        </main>

        <Footer />

        <WhatsAppInquiryDrawer
          items={inquiryItems}
          isOpen={drawerOpen}
          onOpen={() => setDrawerOpen(true)}
          onClose={() => setDrawerOpen(false)}
          onRemove={handleRemoveInquiry}
          onClear={handleClearInquiry}
        />
      </div>
    </MotionConfig>
  );
}
