import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: 'Os templates funcionam no Canva gratuito?',
    answer: 'Sim! Todos os templates foram criados para serem 100% editáveis tanto na versão gratuita quanto no Canva Pro. Você não precisa gastar nada a mais.'
  },
  {
    question: 'Como recebo o acesso aos arquivos?',
    answer: 'Imediatamente após a confirmação do pagamento, você receberá um e-mail com o link de acesso à nossa plataforma exclusiva e aos arquivos do Canva.'
  },
  {
    question: 'Preciso ter experiência com design?',
    answer: 'Nenhuma. O Pack Ultra foi feito para quem não entende de design. Basta arrastar suas fotos, mudar o texto e pronto.'
  },
  {
    question: 'O acesso é vitalício?',
    answer: 'Sim. Uma vez adquirido, o Pack Ultra é seu para sempre, incluindo todas as atualizações futuras que fizermos sem custo adicional.'
  }
];

export default function FAQ({ t }: { t: any }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const questions = t.questions || FAQS;

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-dark-bg relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-display font-black italic tracking-tighter">{t.title}</h2>
          <p className="text-sm md:text-base text-neutral-400 font-medium">{t.sub}</p>
        </div>

        <div className="space-y-4">
          {questions.map((faq: any, i: number) => (
            <div 
              key={i} 
              className="bg-neutral-900/50 border border-neutral-800 rounded-xl md:rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-5 py-5 md:px-8 md:py-6 flex items-center justify-between text-left transition-colors hover:bg-neutral-800/50"
              >
                <span className="font-bold text-base md:text-lg pr-4">{faq.question}</span>
                {openIndex === i ? (
                  <Minus className="w-5 h-5 text-orange-500" />
                ) : (
                  <Plus className="w-5 h-5 text-orange-500" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-5 md:px-8 md:pb-6 text-sm md:text-base text-neutral-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
