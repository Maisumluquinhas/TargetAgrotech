import { motion } from "motion/react";
import { Calendar, MapPin, Users2 } from "lucide-react";
import { Button } from "../ui/Button";

const turmas = [
  { date: "10/Abr", location: "Brasnorte - MT", vagas: 4 },
  { date: "10/Abr", location: "Rorainópolis - RR", vagas: 2 },
  { date: "24/Abr", location: "Novo Progresso - PA", vagas: 5 },
  { date: "01/Mai", location: "Rolim de Moura - RO", vagas: 3 },
  { date: "01/Mai", location: "Sena Madureira - AC", vagas: 6 },
  { date: "15/Mai", location: "Santarém - PA", vagas: 4 },
];

export function Schedule() {
  return (
    <section id="turmas" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Próximas <span className="text-brand-green">Turmas</span></h2>
          <p className="text-white/60 text-lg">Escolha a data e local mais próximos de você e garanta sua participação.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {turmas.map((turma, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-brand-green/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-brand-green font-black text-2xl">
                  <Calendar className="w-6 h-6" />
                  {turma.date}
                </div>
                <div className="px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-[10px] font-black uppercase tracking-widest">
                  Inscrições Abertas
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xl font-bold mb-4">
                <MapPin className="w-5 h-5 text-brand-green" />
                {turma.location}
              </div>

              <div className="flex items-center gap-2 text-sm text-white/50 mb-8 font-medium">
                <Users2 className="w-4 h-4" />
                Restam apenas {turma.vagas} vagas
              </div>

              <Button variant="secondary" className="w-full" asChild>
                <a href={`https://wa.me/5566999763455?text=Quero+reservar+minha+vaga+na+turma+de+${turma.location}`}>
                  Reservar minha vaga
                </a>
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/50 mb-6">Não encontrou sua cidade?</p>
          <Button variant="outline" asChild>
            <a href="https://wa.me/5566999763455?text=Não+encontrei+minha+cidade+na+lista,+gostaria+de+solicitar+uma+turma+na+minha+região">
              Solicitar turma na minha região
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
