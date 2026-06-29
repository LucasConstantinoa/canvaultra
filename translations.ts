import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BackgroundParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const particles = gsap.utils.toArray('.particle');
      
      particles.forEach((particle: any) => {
        gsap.to(particle, {
          x: `+=${Math.random() * 100 - 50}`,
          y: `+=${Math.random() * 100 - 50}`,
          rotation: Math.random() * 360,
          duration: 5 + Math.random() * 5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="particle absolute w-8 h-8 border border-white/10 rounded-lg"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="particle absolute w-4 h-4 bg-brand-primary/10 rounded-full blur-sm"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
