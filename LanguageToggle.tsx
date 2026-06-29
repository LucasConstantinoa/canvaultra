import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ isVisible, onClose }: ToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-full max-w-sm px-6"
        >
          <div className="bg-neutral-900 border-2 border-orange-500/50 rounded-2xl p-4 shadow-[0_20px_50px_rgba(234,88,12,0.3)] flex items-center gap-4 backdrop-blur-xl">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-black uppercase italic tracking-tighter text-sm">Ótima escolha!</p>
              <p className="text-xs text-neutral-400 font-medium">Redirecionando para o checkout seguro...</p>
            </div>
            <button 
              onClick={onClose}
              className="text-neutral-500 hover:text-white text-xs font-bold uppercase"
            >
              Fechar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
