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
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter">{t.title}</h2>
            <p className="text-xl text-neutral-400 font-medium">{t.sub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div 
            className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden cursor-ew-resize group shadow-2xl border-2 border-orange-500/30"
            onMouseMove={handleMouseMove}
            onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const touch = e.touches[0];
                const x = ((touch.clientX - rect.left) / rect.width) * 100;
                setSliderPos(Math.min(Math.max(x, 0), 100));
            }}
          >
            {/* After (New) */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 to-rose-600/40 flex items-center justify-center">
                <div className="text-center space-y-4">
                    <p className="text-3xl font-display font-black italic tracking-tighter">{t.after}</p>
                    <p className="text-xs tracking-[0.2em] uppercase font-bold opacity-80">{t.afterSub}</p>
                </div>
            </div>

            {/* Before (Old) */}
            <div 
                className="absolute inset-0 bg-neutral-900 flex items-center justify-center grayscale"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
                <div className="text-center space-y-4">
                    <p className="text-3xl font-display font-black italic tracking-tighter text-neutral-600">{t.before}</p>
                    <p className="text-xs tracking-[0.2em] uppercase font-bold opacity-40">{t.beforeSub}</p>
                </div>
            </div>

            {/* Handle */}
            <div 
                className="absolute top-0 bottom-0 w-1 bg-orange-500 z-20"
                style={{ left: `${sliderPos}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-xl">
                    <div className="flex gap-1">
                        <div className="w-0.5 h-4 bg-white/50" />
                        <div className="w-0.5 h-4 bg-white/50" />
                    </div>
                </div>
            </div>

            {/* Fake Cursor Animation */}
            <div ref={cursorRef} className="absolute z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <MousePointer2 className="w-8 h-8 text-white fill-orange-600 drop-shadow-lg" />
            </div>
          </div>

          <div className="space-y-8">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.benefits.filter((_: any, i: number) => i !== 2).map((benefit: string, i: number) => (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="flex items-center gap-3 p-4 bg-neutral-900 border border-neutral-800 rounded-2xl group hover:border-orange-500/50 transition-colors"
                    >
                        <CheckCircle2 className="w-6 h-6 text-orange-500" />
                        <span className="font-bold text-sm uppercase tracking-tight">{benefit}</span>
                    </motion.div>
                ))}
             </div>

             <div className="p-8 bg-neutral-900/50 border border-neutral-800 rounded-3xl space-y-4">
                <p className="text-lg leading-snug text-neutral-400 font-medium italic">
                    {t.quote}
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
