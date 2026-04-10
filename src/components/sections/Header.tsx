import { motion } from "motion/react";
import { Button } from "../ui/Button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-darker/80 backdrop-blur-md border-bottom border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-brand-green rounded-lg flex items-center justify-center font-black text-brand-darker text-xl">
            T
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-xl tracking-tighter">TARGET</span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-brand-green">AGROTECH</span>
          </div>
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#beneficios" className="text-sm font-medium text-white/70 hover:text-brand-green transition-colors">Diferenciais</a>
          <a href="#conteudo" className="text-sm font-medium text-white/70 hover:text-brand-green transition-colors">Conteúdo</a>
          <a href="#turmas" className="text-sm font-medium text-white/70 hover:text-brand-green transition-colors">Agenda</a>
          <a href="#faq" className="text-sm font-medium text-white/70 hover:text-brand-green transition-colors">Dúvidas</a>
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Button variant="outline" size="sm" className="hidden sm:flex" asChild>
            <a href="https://wa.me/5566999763455">Contato</a>
          </Button>
        </motion.div>
      </div>
    </header>
  );
}
