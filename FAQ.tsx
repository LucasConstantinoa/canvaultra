import { useEffect, useState, useRef } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Hero from './components/Hero';
import Desire from './components/Desire';
import Showcase from './components/Showcase';
import Demo from './components/Demo';
import Bonus from './components/Bonus';
import SocialProof from './components/SocialProof';
import FAQ from './components/FAQ';
import Offer from './components/Offer';
import Footer from './components/Footer';
import Toast from './components/Toast';
import BackgroundParticles from './components/BackgroundParticles';
import BackToTop from './components/BackToTop';
import LanguageToggle from './components/LanguageToggle';
import SkeletonLanding from './components/SkeletonLanding';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import gsap from 'gsap';
import { motion, useScroll, useSpring } from 'motion/react';

import { translations } from './translations';

export default function App() {
  return (
    <Routes>
      <Route path="/brazil" element={<MainContent lang="pt" />} />
      <Route path="/eng" element={<MainContent lang="en" />} />
      <Route path="/port" element={<MainContent lang="pt_PT" />} />
      <Route path="/" element={<Navigate to="/brazil" replace />} />
    </Routes>
  );
}

function MainContent({ lang }: { lang: 'pt' | 'en' | 'pt_PT' }) {
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const mainRef = useRef<HTMLDivElement>(null);
  
  const t = translations[lang];
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      // Entrance animations for sections
      const sections = gsap.utils.toArray('.reveal-section');
      sections.forEach((section: any) => {
        gsap.fromTo(section, 
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
              once: true,
              id: 'section-reveal'
            }
          }
        );
      });

      // Global refresh
      ScrollTrigger.refresh();
    });

    // ROBUST REFRESH STRATEGY:
    // 1. Refresh on container resize
    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    if (mainRef.current) {
      resizeObserver.observe(mainRef.current);
    }

    // 2. Refresh when all images are loaded
    const images = mainRef.current?.querySelectorAll('img');
    let loadedCount = 0;
    const onImageLoad = () => {
      loadedCount++;
      if (loadedCount === images?.length) {
        ScrollTrigger.refresh();
      }
    };
    images?.forEach(img => {
      if (img.complete) onImageLoad();
      else img.addEventListener('load', onImageLoad);
    });

    // 3. Refresh on window load as fallback
    window.addEventListener('load', () => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      resizeObserver.disconnect();
      images?.forEach(img => img.removeEventListener('load', onImageLoad));
      window.removeEventListener('load', () => ScrollTrigger.refresh());
    };
  }, [lang, isLoading]);

  const handleCTAClick = () => {
    const offerSection = document.getElementById('offer-section');
    if (offerSection) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: offerSection, offsetY: 50 },
        ease: 'power3.inOut'
      });
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 4000);
    }
  };

  const handleLangChange = (newLang: 'pt' | 'en' | 'pt_PT') => {
    const paths = {
      pt: '/brazil',
      en: '/eng',
      pt_PT: '/port'
    };
    navigate(paths[newLang]);
  };

  return (
    <main ref={mainRef} className="relative selection:bg-brand-primary selection:text-white bg-dark-bg overflow-x-hidden">
      <Helmet>
        <title>{t.seo.title}</title>
        <meta name="description" content={t.seo.description} />
        <html lang={lang.split('_')[0]} />
      </Helmet>

      {isLoading ? (
        <SkeletonLanding />
      ) : (
        <>
          <BackgroundParticles />
          <BackToTop />
          
          {/* Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-brand-primary origin-left z-[100]"
            style={{ scaleX }}
          />

          {/* Language Toggle Fixed */}
          <div className="fixed top-6 right-6 z-[100]">
            <LanguageToggle 
              lang={lang} 
              onSelect={handleLangChange} 
            />
          </div>

          {/* Success Toast */}
          <Toast isVisible={showToast} onClose={() => setShowToast(false)} />

          {/* Decorative top glow */}
          <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none z-0" />
          
          <div className="relative z-10 reveal-section opacity-0"><Hero onCTA={handleCTAClick} t={t.hero} /></div>
          <div className="relative z-10 reveal-section opacity-0"><Desire onCTA={handleCTAClick} t={t.desire} /></div>
          <div className="relative z-20"><Showcase t={t.showcase} /></div>
          <div className="relative z-10 reveal-section opacity-0"><Demo t={t.demo} /></div>
          <div className="relative z-10 reveal-section opacity-0"><SocialProof t={t.socialProof} /></div>
          <div className="relative z-10 reveal-section opacity-0"><FAQ t={t.faq} /></div>
          <div className="relative z-10 reveal-section opacity-0"><Offer onCTA={handleCTAClick} t={t.offer} /></div>
          <div className="relative z-10"><Footer t={t.footer} /></div>
        </>
      )}
    </main>
  );
}

