import { motion } from "motion/react";
import { Play, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-xs font-bold tracking-widest uppercase mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
            </span>
            Curso presencial com prática em campo real
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]"
          >
            Transforme sua Carreira: <br />
            <span className="text-brand-green">Piloto de Drone</span> de Elite
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed"
          >
            Domine a tecnologia que está revolucionando o campo. Formação completa com drones profissionais, CAAR incluso e suporte para faturamento imediato no agro.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16"
          >
            <Button variant="whatsapp" size="lg" className="w-full sm:w-auto" asChild>
              <a href="https://wa.me/5566999763455?text=Quero+mais+informações+sobre+o+curso+de+Drone+Agrícola">
                Garantir minha vaga agora
              </a>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
              <a href="#turmas">Ver próximas turmas</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative w-full aspect-video max-w-5xl rounded-3xl overflow-hidden border border-white/10 shadow-premium group cursor-pointer"
          >
            <img 
              src="https://picsum.photos/seed/drone-agro/1920/1080" 
              alt="Drone Agrícola em Operação" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-darker/40 flex items-center justify-center group-hover:bg-brand-darker/20 transition-colors">
              <div className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-brand-darker fill-current ml-1" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 w-full"
          >
            {[
              "CAAR Incluso",
              "Prática Real",
              "Certificado",
              "Suporte Vitalício"
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-sm font-bold text-white/60">
                <CheckCircle2 className="w-5 h-5 text-brand-green" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
