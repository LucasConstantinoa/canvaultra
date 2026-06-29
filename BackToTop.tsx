import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  { name: 'Ricardo Silva', role: 'Infoprodutor', text: 'O melhor investimento que fiz este ano. Minha autoridade no Instagram mudou da água pro vinho.' },
  { name: 'Ana Paula', role: 'Social Media', text: 'Meus clientes estão amando o novo visual. Ganhei agilidade e qualidade.' },
  { name: 'Bruno Mendes', role: 'Ecommerce', text: 'Vendas aumentaram significativamente após padronizar o design com o Pack Ultra.' },
  { name: 'Clara Santos', role: 'Designer', text: 'Uso como base para agilizar meu fluxo. A estrutura é impecável.' },
  { name: 'Diego Lima', role: 'Dropshipping', text: 'Fácil, rápido e converte de verdade. Recomendo para todos os iniciantes.' }
];

export default function SocialProof({ t }: { t: any }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const testimonials = t.testimonials || TESTIMONIALS;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.testimonial-card');
      const totalWidth = items.length * 400 + (items.length - 1) * 32;

      gsap.to('.testimonial-track', {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });
    }, sliderRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-neutral-900/30 overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-16 text-center lg:text-left">
        <h2 className="text-3xl md:text-5xl font-display font-black italic tracking-tighter mb-4">
          {t.title} <span className="text-gradient">{t.gradient}</span> {t.suffix}
        </h2>
        <p className="text-sm md:text-base text-neutral-400 font-medium max-w-2xl">
          {t.sub}
        </p>
      </div>

      <div ref={sliderRef} className="relative">
        <div className="testimonial-track flex gap-6 md:gap-8 px-6 md:px-8 w-fit">
          {[...testimonials, ...testimonials].map((item: any, i) => (
            <div 
              key={i} 
              className="testimonial-card w-[85vw] md:w-[400px] shrink-0 bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-[2rem] md:rounded-3xl space-y-4 md:space-y-6 shadow-xl"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <p className="text-lg text-neutral-300 font-medium italic leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-neutral-800 border border-white/5" />
                <div>
                  <p className="font-black uppercase italic tracking-tighter text-sm">{item.name}</p>
                  <p className="text-[10px] text-orange-500 font-bold uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
