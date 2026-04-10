import { motion } from "motion/react";
import { Button } from "../ui/Button";

export function FinalCTA() {
  return (
    <section className="py-24 bg-brand-green/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,176,80,0.1),transparent_70%)]" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Seja você sua <br />
            <span className="text-brand-green">prioridade, sempre.</span>
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            As vagas para as próximas turmas estão acabando. Garanta seu futuro profissional hoje mesmo com a maior autoridade do agro.
          </p>
          <Button variant="whatsapp" size="lg" className="h-16 px-12 text-xl" asChild>
            <a href="https://wa.me/5566999763455?text=Quero+falar+com+um+consultor+agora">
              Falar com um consultor agora
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
