import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layout, Rocket, Palette, TrendingUp } from 'lucide-react';

const ITEMS = [
  { 
    icon: Layout, 
    color: 'from-blue-500 to-cyan-500', 
    image: 'https://i.imgur.com/YRMKWZJ.png' 
  },
  { 
    icon: Rocket, 
    color: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  },
  { 
    icon: Palette, 
    color: 'from-orange-500 to-yellow-500',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80'
  },
  { 
    icon: TrendingUp, 
    color: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80'
  }
];

interface ShowcaseCardProps {
  item: any;
  translation: any;
  index: number;
  key?: React.Key;
}

function ShowcaseCard({ item, translation, index }: ShowcaseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Parallax Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="w-[85vw] md:w-[400px] h-[480px] md:h-[550px] bg-[#111] border border-neutral-800 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 flex flex-col justify-between group hover:border-brand-primary/50 transition-all cursor-crosshair relative shrink-0"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className={index % 2 === 0 ? 'md:translate-y-4' : 'md:-translate-y-4'}
      >
        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-neutral-800 flex items-center justify-center mb-6 md:mb-8 shadow-lg`}>
          <item.icon className="w-6 h-6 md:w-7 md:h-7 text-orange-500" />
        </div>
        <h3 className="text-xl md:text-2xl font-display font-black italic tracking-tight mb-3 md:mb-4 leading-tight">
          {translation?.title}
        </h3>
        <p className="text-neutral-500 text-xs md:text-sm font-medium leading-relaxed">
          {translation?.description}
        </p>
      </div>
      
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="h-40 md:h-48 w-full rounded-2xl bg-neutral-800 border border-white/5 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl"
      >
        {item.image ? (
          <img 
            src={item.image} 
            alt={translation?.title} 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${item.color} opacity-20`} />
        )}
      </div>

      {/* GSAP Tooltip Target Area */}
      <div className="absolute inset-0 z-50 tooltip-trigger" data-tech={translation?.tech} />
    </motion.div>
  );
}

export default function Showcase({ t }: { t: any }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const updateScroll = () => {
        const scrollWidth = sectionRef.current?.scrollWidth || 0;
        const windowWidth = window.innerWidth;
        const xTranslate = -(scrollWidth - windowWidth);

        // Horizontal Scroll
        gsap.fromTo(
          sectionRef.current,
          { translateX: 0 },
          {
            translateX: xTranslate,
            ease: 'none',
            scrollTrigger: {
              trigger: triggerRef.current,
              start: 'top top',
              end: () => `+=${scrollWidth}`,
              scrub: 1,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              id: 'showcase-horizontal'
            },
          }
        );
      };

      updateScroll();

      // Refresh on internal resize (useful if items load images)
      const resizeObserver = new ResizeObserver(() => {
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      });
      if (sectionRef.current) resizeObserver.observe(sectionRef.current);

      // Tooltip Follow Logic
      const tooltip = tooltipRef.current;
      const triggers = document.querySelectorAll('.tooltip-trigger');

      const moveTooltip = (e: MouseEvent) => {
        gsap.to(tooltip, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: 'power2.out'
        });
      };

      triggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', (e: any) => {
          const tech = e.target.getAttribute('data-tech');
          if (tooltip) {
            tooltip.innerHTML = tech;
            gsap.to(tooltip, { opacity: 1, scale: 1, duration: 0.2 });
          }
          window.addEventListener('mousemove', moveTooltip);
        });

        trigger.addEventListener('mouseleave', () => {
          gsap.to(tooltip, { opacity: 0, scale: 0.8, duration: 0.2 });
          window.removeEventListener('mousemove', moveTooltip);
        });
      });

      return () => {
        resizeObserver.disconnect();
      };
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="overflow-hidden bg-dark-bg relative z-20 border-y border-white/5">
      {/* GSAP Floating Tooltip */}
      <div 
        ref={tooltipRef}
        className="fixed top-0 left-0 pointer-events-none z-[999] px-4 py-2 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full opacity-0 scale-90 origin-bottom-left whitespace-nowrap shadow-2xl shadow-orange-600/20"
        style={{ transform: 'translate(-50%, -150%)' }}
      />

      <div ref={triggerRef} className="bg-dark-bg">
        <div ref={sectionRef} className="h-[100dvh] md:h-screen w-[350vw] md:w-[250vw] flex flex-row items-center relative px-6 md:px-[10vw] bg-dark-bg">
          <div className="w-[85vw] md:w-[70vw] shrink-0 mr-12 md:mr-0">
             <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-black italic tracking-tighter mb-4 md:mb-8">
               {t.title} <br />
               <span className="text-gradient">{t.gradient}</span>
             </h2>
             <p className="text-base md:text-xl text-neutral-400 max-w-lg font-medium leading-snug">
               {t.sub}
             </p>
          </div>

          <div className="flex gap-6 md:gap-8 items-center h-full py-12 md:py-20">
            {ITEMS.map((item, index) => (
              <ShowcaseCard 
                key={index} 
                item={item} 
                translation={t.items[index]} 
                index={index} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
