import { motion } from "motion/react";
import { Target, Award, MapPin } from "lucide-react";

export function About() {
  return (
    <section className="py-24 bg-brand-dark border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden border border-white/10 shadow-premium">
              <img 
                src="https://picsum.photos/seed/target-team/800/1000" 
                alt="Equipe Target Agrotech" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-green/20 blur-[100px] -z-10" />
          </motion.div>

          <div>
            <div className="inline-flex items-center gap-2 text-brand-green font-bold uppercase tracking-widest text-sm mb-6">
              <Target className="w-5 h-5" />
              Autoridade Nacional
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              Liderando a <br />
              <span className="text-brand-green">Inovação no Campo</span>
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Com presença consolidada em mais de 10 estados brasileiros, a Target Agrotech é a maior autoridade em treinamentos de tecnologia aeroagrícola. Nossa missão é profissionalizar a operação de drones no campo com instrutores que vivem a realidade do agro diariamente.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-bold text-xl">+1.000</h4>
                  <p className="text-sm text-white/50">Alunos formados e atuando no mercado.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Presença Nacional</h4>
                  <p className="text-sm text-white/50">Turmas em todas as regiões do Brasil.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
