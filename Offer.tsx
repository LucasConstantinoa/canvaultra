import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Desire({ onCTA, t }: { onCTA?: () => void; t: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 150]);

  return (
    <section ref={containerRef} className="relative py-24 px-6 overflow-hidden bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 z-10">
            <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter leading-tight">
              {t.title}
            </h2>
            <p className="text-xl text-neutral-400 leading-relaxed font-medium">
              {t.sub}
            </p>
            
            <motion.button
              onClick={onCTA}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border-2 border-brand-primary/30 rounded-xl font-black uppercase italic tracking-wider text-brand-primary hover:bg-brand-primary/5 transition-colors"
            >
              {t.cta}
            </motion.button>
          </div>

          <div className="relative h-[500px] flex items-center justify-center">
             {/* Floating Templates Simulation */}
             <motion.div style={{ y: y1 }} className="absolute left-0 top-10 w-48 h-64 bg-neutral-900 border border-neutral-800 rounded-2xl z-20 overflow-hidden shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-brand-primary/30 to-transparent p-4 flex flex-col justify-end">
                    <p className="text-[10px] font-black uppercase tracking-widest text-orange-500">Ultra Template</p>
                </div>
             </motion.div>
             
             <motion.div style={{ y: y2 }} className="absolute right-0 bottom-10 w-56 h-72 bg-neutral-900 border border-neutral-800 rounded-2xl z-10 overflow-hidden shadow-2xl border-white/20">
                <div className="w-full h-full bg-gradient-to-tr from-brand-secondary/30 to-transparent p-6 flex flex-col justify-end">
                    <p className="text-[10px] font-black uppercase tracking-widest text-rose-500">Millionaire Pack</p>
                </div>
             </motion.div>

             {/* Comparison Card */}
             <div className="w-full max-w-sm aspect-[4/5] bg-neutral-900 rounded-3xl border border-neutral-800 p-8 shadow-inner overflow-hidden flex flex-col gap-6">
                <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-500 mb-4">Diferença Brutal</p>
                    <div className="h-1 w-12 bg-orange-500 rounded-full" />
                </div>
                <div className="flex-1 flex flex-col gap-4">
                    <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/5">
                        <p className="text-sm font-medium text-red-400">Design Comum</p>
                        <p className="text-xs text-gray-500">Amadorismo, baixa conversão.</p>
                    </div>
                    <div className="p-4 rounded-xl border border-green-500/30 bg-green-500/5 shadow-lg shadow-green-500/10">
                        <p className="text-sm font-medium text-green-400">Design Ultra</p>
                        <p className="text-xs text-gray-400">Autoridade, profissionalismo, vendas.</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
