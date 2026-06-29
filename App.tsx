import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MousePointer2 } from 'lucide-react';
import gsap from 'gsap';

export default function Demo({ t }: { t: any }) {
  const [sliderPos, setSliderPos] = useState(50);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
     // Animate cursor to simulate "ease of use"
     const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
     tl.to(cursorRef.current, {
        x: 100, y: 150, duration: 1.5, ease: "power2.inOut"
     })
     .to(cursorRef.current, { scale: 0.8, duration: 0.2 })
     .to(cursorRef.current, { scale: 1, duration: 0.2 })
     .to(cursorRef.current, { x: -50, y: 50, duration: 1.5, ease: "power2.inOut" });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(x, 0), 100));
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-black italic tracking-tighter">{t.title}</h2>
            <p className="text-base md:text-xl text-neutral-400 font-medium">{t.sub}</p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="w-full max-w-3xl space-y-6 md:space-y-8">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {t.benefits.map((benefit: string, i: number) => (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="flex items-center gap-3 p-4 bg-neutral-900 border border-neutral-800 rounded-xl md:rounded-2xl group hover:border-orange-500/50 transition-colors"
                    >
                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-orange-500 shrink-0" />
                        <span className="font-bold text-xs md:text-sm uppercase tracking-tight">{benefit}</span>
                    </motion.div>
                ))}
             </div>

             <div className="p-6 md:p-8 bg-neutral-900/50 border border-neutral-800 rounded-2xl md:rounded-3xl space-y-4">
                <p className="text-base md:text-lg leading-snug text-neutral-400 font-medium italic">
                    {t.quote}
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
