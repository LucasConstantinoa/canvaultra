import { motion } from 'motion/react';
import { BookOpenCheck, Rocket, Timer, TrendingUp, Coins, Sparkles } from 'lucide-react';

const BENEFITS = [
  { icon: Rocket, text: 'Vendas Diárias Automáticas' },
  { icon: Coins, text: 'Estrutura de Baixo Ticket' },
  { icon: Timer, text: 'Escala em 2 Horas' },
  { icon: TrendingUp, text: 'Estratégia de Alto Giro' }
];

export default function Bonus({ onCTA, t }: { onCTA?: () => void; t: any }) {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-rose-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="bg-neutral-900 border-2 border-brand-primary/20 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16 shadow-2xl">
          
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 border border-brand-primary/30 rounded-full">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">{t.badge}</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-display font-black italic tracking-tighter leading-none">
                {t.bonusTitle} <br />
                <span className="text-gradient">{t.bonusGradient}</span>
              </h2>
              <p className="text-xl text-neutral-400 font-medium leading-snug max-w-xl">
                {t.bonusSub}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BENEFITS.map((item, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-orange-500" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-tight text-neutral-300">
                    {t.items[i] || item.text}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <motion.button
                onClick={onCTA}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white/10 hover:border-brand-primary/50 rounded-2xl font-black uppercase italic tracking-wider text-sm transition-all flex items-center gap-3 group"
              >
                {t.cta}
                <BookOpenCheck className="w-5 h-5 text-orange-500 group-hover:scale-110 transition-transform" />
              </motion.button>
            </div>
          </div>

          <div className="w-full lg:w-1/3 aspect-[3/4] relative">
            <div className="relative h-full w-full bg-neutral-800 border-2 border-neutral-700 rounded-[2.5rem] overflow-hidden shadow-2xl rotate-[-2deg] group flex flex-col">
               {/* Mockup Browser Header */}
               <div className="h-7 bg-neutral-900 border-b border-neutral-700 flex items-center justify-between px-4 shrink-0">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                  </div>
                  <div className="w-32 h-2.5 bg-neutral-800 rounded-full" />
                  <div className="w-4" />
               </div>
               
               <div className="relative flex-1 overflow-hidden bg-neutral-900 group/mockup">
                 {/* Site Preview Image with Scroll Effect */}
                 <div className="w-full h-full overflow-hidden">
                   <img 
                     src="https://i.imgur.com/92HgfFB.png" 
                     alt="Método 2H Low Preview"
                     className="w-full h-auto object-cover object-top transition-transform duration-[5000ms] ease-in-out group-hover/mockup:-translate-y-1/2"
                     referrerPolicy="no-referrer"
                   />
                 </div>

                 <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60 pointer-events-none" />
               </div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-rose-600 rounded-full flex flex-col items-center justify-center shadow-xl rotate-12"
            >
               <span className="text-[10px] font-black uppercase leading-none">VALOR</span>
               <span className="text-xl font-display font-black italic tracking-tighter">{t.free}</span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
