export default function Footer({ t }: { t: any }) {
  return (
    <footer className="py-20 px-6 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="space-y-4 text-center md:text-left">
            <h3 className="text-2xl font-display font-black italic tracking-tighter">Pack Canva Ultra</h3>
            <p className="text-neutral-500 max-w-xs font-bold uppercase text-[10px] tracking-widest leading-relaxed">Elevando o nível do design digital para players que buscam o milhão.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
            {t.links.map((link: string, i: number) => (
              <a key={i} href="#" className="hover:text-white transition-colors">{link}</a>
            ))}
        </div>

        <div className="text-center md:text-right space-y-2">
            <p className="text-[10px] text-neutral-600 font-black uppercase tracking-widest">
                Copyright © 2026 {t.rights}
            </p>
            <p className="text-[10px] text-neutral-800 max-w-xs mx-auto md:ml-auto leading-relaxed font-bold uppercase">
                {t.disclaimer}
            </p>
        </div>
      </div>
    </footer>
  );
}
