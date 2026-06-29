import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Hero({ onCTA, t }: { onCTA?: () => void; t: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered text entry
      const tl = gsap.timeline();
      tl.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
      .from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.4')
      .from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
      }, '-=0.2');

      // Floating 3D Mockup Animation
      gsap.to('.hero-mockup', {
        y: -20,
        rotationZ: 2,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-12 md:pt-32 md:pb-20 px-4 md:px-6 overflow-hidden bg-dark-bg z-10">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-primary/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center z-10">
        <div className="space-y-6 md:space-y-8 text-center lg:text-left">
          <div className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full mb-2 md:mb-4">
             <span className="text-orange-400 text-[10px] font-bold uppercase tracking-widest">{t.badge}</span>
          </div>

          <h1 
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tighter leading-[1] md:leading-[0.95] italic"
          >
            {t.title1} <br />
            <span className="text-gradient">{t.gradient}</span>, <br />
            {t.title2}
          </h1>
          
          <p 
            ref={subRef}
            className="text-base md:text-xl text-neutral-400 max-w-xl mx-auto lg:mx-0 leading-snug font-medium"
          >
            {t.sub}
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2 md:pt-4">
            <motion.button
              onClick={onCTA}
              whileTap={{ scale: 0.98 }}
              className="btn-vibrant w-full sm:w-auto px-8 md:px-10 py-5 md:py-6 rounded-2xl text-lg md:text-xl"
            >
              {t.cta}
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="hero-mockup relative w-full max-w-[500px] aspect-square lg:aspect-video rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 p-4 shadow-2xl rotate-[-3deg]">
             {/* Mockup content representation */}
             <div className="w-full h-full rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 p-6 flex flex-col gap-4">
                <div className="h-8 w-1/3 bg-white/10 rounded-full" />
                <div className="grid grid-cols-3 gap-3 flex-1">
                   {[...Array(6)].map((_, i) => (
                     <div key={i} className="rounded-xl bg-white/5 border border-white/5 overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-tr from-brand-primary/20 to-transparent" />
                     </div>
                   ))}
                </div>
             </div>
          </div>
          
          {/* Floating Elements */}
          <div className="hero-mockup absolute -top-10 -right-5 w-32 h-32 glass-morphism rounded-2xl rotate-[12deg] flex items-center justify-center p-4">
              <div className="w-full h-full bg-brand-secondary/20 rounded-lg" />
          </div>
          <div className="hero-mockup absolute -bottom-10 -left-10 w-40 h-40 glass-morphism rounded-2xl rotate-[-8deg] flex items-center justify-center p-4">
              <div className="w-full h-full bg-brand-primary/20 rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
