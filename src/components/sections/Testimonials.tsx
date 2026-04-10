import { motion } from "motion/react";
import { Play } from "lucide-react";

const testimonials = [
  { id: 1, name: "João Silva", role: "Produtor Rural", thumb: "https://picsum.photos/seed/depo1/400/600" },
  { id: 2, name: "Maria Oliveira", role: "Piloto Profissional", thumb: "https://picsum.photos/seed/depo2/400/600" },
  { id: 3, name: "Carlos Santos", role: "Empresário do Agro", thumb: "https://picsum.photos/seed/depo3/400/600" },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">O que nossos <span className="text-brand-green">Alunos Dizem</span></h2>
          <p className="text-white/60 text-lg">Resultados reais de quem decidiu profissionalizar sua operação no campo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 group cursor-pointer"
            >
              <img 
                src={item.thumb} 
                alt={`Depoimento de ${item.name}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-darker via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center shadow-glow opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-6 h-6 text-brand-darker fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6">
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-sm text-brand-green font-medium">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
