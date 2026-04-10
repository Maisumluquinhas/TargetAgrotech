import { motion } from "motion/react";
import { Zap, ShieldCheck, Users, LifeBuoy } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Foco 100% Prático",
    description: "Nada de apenas teoria. Você pega no controle, planeja a missão e executa a aplicação em campo real com drones profissionais."
  },
  {
    icon: ShieldCheck,
    title: "Habilitação Legal",
    description: "O curso já contempla o CAAR, exigência do MAPA para operação profissional de drones de pulverização em todo o Brasil."
  },
  {
    icon: Users,
    title: "Networking de Peso",
    description: "Conecte-se com proprietários rurais e empresas que buscam pilotos qualificados constantemente em nossa rede."
  },
  {
    icon: LifeBuoy,
    title: "Suporte Vitalício",
    description: "Dúvidas no primeiro serviço sozinho? Nossa equipe técnica está a um clique de distância para te auxiliar sempre."
  }
];

export function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Diferenciais <span className="text-brand-green">Target</span></h2>
          <p className="text-white/60 text-lg">Por que somos a maior escola de drones agrícolas do Brasil? Entregamos o que o mercado exige.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-brand-green/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <benefit.icon className="w-7 h-7 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
              <p className="text-white/50 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
