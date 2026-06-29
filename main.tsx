import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { Unlock, ShieldCheck, Clock } from 'lucide-react';

export default function Offer({ onCTA, t }: { onCTA?: () => void; t: any }) {
  const originalPriceRef = useRef<HTMLSpanElement>(null);
  const promoPriceRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 15 * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Use a simple animation that doesn't hide content if it already played
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#offer-section',
          start: 'top center',
          once: true // Only run once
        }
      });

      tl.to('.price-line', {
        scaleX: 1,
        duration: 0.5,
        ease: 'power2.inOut',
        delay: 0.5
      })
      .from(promoPriceRef.current, {
          y: -30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
      }, "-=0.2");
    });

    return () => ctx.revert();
  }, []); // Run only once on mount

  // More resilient price splitting
  const priceParts = (t.price || '').split(' ').filter(Boolean);
  const currency = priceParts[0] || 'R$';
  const amount = priceParts[1] || '0,00';

  return (
    <section id="offer-section" className="py-32 px-6 relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-display font-black italic tracking-tighter">{t.title}</h2>
            <p className="text-xl text-neutral-400 font-medium">{t.sub}</p>
        </div>

        <div className="bg-neutral-900/80 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 border-2 border-white/5 shadow-[0_0_80px_rgba(234,88,12,0.1)]">
            <div className="space-y-8 md:space-y-10">
                <div className="relative inline-block">
                    <span ref={originalPriceRef} className="text-2xl md:text-4xl text-neutral-500 font-bold opacity-60">
                        {t.priceFrom}
                    </span>
                    <div className="price-line absolute top-1/2 left-0 right-0 h-[3px] md:h-[4px] bg-red-600 scale-x-0 origin-left" />
                </div>

                <div ref={promoPriceRef} className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-600/10 border border-red-600/30 rounded-full mb-2 md:mb-4">
                        <Clock className="w-4 h-4 text-red-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                            {t.timer} {formatTime(timeLeft)}
                        </span>
                    </div>
                    <p className="text-xs md:text-sm text-orange-500 font-black uppercase tracking-[0.3em]">{t.priceLabel}</p>
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-white text-[10px] md:text-sm font-black uppercase block tracking-widest mb-1 md:mb-2">{t.installments}</span>
                        <div className="flex items-center justify-center gap-1 md:gap-2">
                           <span className="text-2xl md:text-4xl font-black mt-1 md:mt-2">{currency}</span>
                           <span className="text-6xl md:text-9xl font-display font-black text-white leading-none">{amount}</span>
                        </div>
                    </div>
                    <p className="text-neutral-500 text-xs md:text-base font-bold">{t.cash}</p>
                    
                    <div className="flex flex-col items-center gap-6">
                        <motion.button
                          onClick={() => {
                            if (t.checkoutUrl && t.checkoutUrl !== '#') {
                              window.location.href = t.checkoutUrl;
                            } else if (onCTA) {
                              onCTA();
                            }
                          }}
                          whileTap={{ scale: 0.98 }}
                          className="btn-vibrant w-full max-w-md px-6 md:px-10 py-5 md:py-7 rounded-xl md:rounded-2xl text-xl md:text-2xl transition-all"
                        >
                          {t.cta}
                          <Unlock className="w-7 h-7" />
                        </motion.button>
                        
                        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">
                            <div className="flex items-center gap-2 text-green-500">
                               <ShieldCheck className="w-5 h-5" />
                               {t.guarantee.toUpperCase()}
                            </div>
                            <div className="flex items-center gap-2">
                               PIX E CARTÃO
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <p className="text-sm text-gray-500 max-w-lg mx-auto leading-relaxed">
            {t.footer}
        </p>
      </div>
    </section>
  );
}
