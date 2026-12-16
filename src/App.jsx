import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Toaster } from 'sonner';
import AmbientPetals from './components/AmbientPetals';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import Collection from './components/Collection';
import WhyChooseUs from './components/WhyChooseUs';
import PromotionalBanner from './components/PromotionalBanner';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import GalleryLightbox from './components/GalleryLightbox';
import WhatsAppModal from './components/WhatsAppModal';

const SECTION_IDS = ['home', 'collection', 'why-choose-us', 'contact'];

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C5A04B] via-[#800020] to-[#C5A04B] origin-left z-50 pointer-events-none"
    />
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSection, setActiveSection] = useState('home');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDesign, setEnquiryDesign] = useState(null);

  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
  });

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenEnquiry = (design = null) => {
    setEnquiryDesign(design);
    setEnquiryOpen(true);
  };

  const handlePreviewItem = (selectedItem, list) => {
    const idx = list.findIndex((x) => x.id === selectedItem.id);
    setLightboxState({
      items: list,
      index: idx >= 0 ? idx : 0,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <div className="relative min-h-screen flex flex-col bg-[#FDF3E9] text-[#4D2525]">
        <AmbientPetals />

        <Navbar
          activeSection={activeSection}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onScrollToSection={scrollToSection}
          onOpenEnquiry={() => handleOpenEnquiry(null)}
        />

        <main className="flex-1">
          <Hero onOpenEnquiry={() => handleOpenEnquiry(null)} />
          <CategoryBar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          <Collection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onPreviewItem={handlePreviewItem}
          />
          <WhyChooseUs />
          <PromotionalBanner onOpenEnquiry={() => handleOpenEnquiry(null)} />
          <ContactSection onOpenEnquiry={() => handleOpenEnquiry(null)} />
        </main>

        <Footer
          onScrollToSection={scrollToSection}
          onOpenEnquiry={() => handleOpenEnquiry(null)}
        />
      </div>

      <GalleryLightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
        onEnquireDesign={(design) => handleOpenEnquiry(design)}
      />

      <WhatsAppModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialDesign={enquiryDesign}
      />

      <Toaster
        position="bottom-right"
        richColors
        toastOptions={{
          style: {
            background: '#FFFBF4',
            border: '1px solid #E5CEB2',
            color: '#4D2525',
          },
        }}
      />
    </MotionConfig>
  );
}
