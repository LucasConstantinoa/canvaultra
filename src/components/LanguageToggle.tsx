import { Languages } from 'lucide-react';

interface LanguageToggleProps {
  lang: 'pt' | 'en' | 'pt_PT';
  onSelect: (lang: 'pt' | 'en' | 'pt_PT') => void;
}

export default function LanguageToggle({ lang, onSelect }: LanguageToggleProps) {
  const languages: ('pt' | 'en' | 'pt_PT')[] = ['pt', 'en', 'pt_PT'];
  
  const labels = {
    pt: '🇧🇷 PT-BR',
    en: '🇺🇸 EN',
    pt_PT: '🇵🇹 PT-PT'
  };

  const handleToggle = () => {
    const currentIndex = languages.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    onSelect(languages[nextIndex]);
  };

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full hover:border-brand-primary/50 transition-all group backdrop-blur-xl"
    >
      <Languages className="w-4 h-4 text-orange-500" />
      <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-white">
        {labels[lang]}
      </span>
    </button>
  );
}
