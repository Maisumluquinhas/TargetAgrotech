import { motion } from "motion/react";
import { CheckCircle2, CreditCard, BadgePercent } from "lucide-react";
import { Button } from "../ui/Button";

export function Offer() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative max-w-5xl mx-auto rounded-[40px] bg-gradient-to-br from-brand-green/20 to-brand-dark border border-brand-green/30 p-8 md:p-16 shadow-premium overflow-hidden">
          <div className="absolute top-8 right-8 bg-red-500 text-white px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase animate-pulse">
            Últimas Vagas
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Invista no seu <br />
                <span className="text-brand-green">Futuro no Agro</span>
              </h2>
              
              <div className="space-y-4 mb-10">
                {[
                  "Certificação Profissional Target",
                  "Habilitação CAAR inclusa",
                  "Acesso a drones de última geração",
                  "Material didático exclusivo",
                  "Suporte pós-curso vitalício"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-medium text-white/80">
                    <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-darker/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              <div className="flex items-center gap-2 text-brand-gold text-sm font-bold uppercase tracking-widest mb-6">
                <BadgePercent className="w-5 h-5" />
                Matrícula Promocional
              </div>
              
              <div className="mb-8">
                <p className="text-white/50 text-sm uppercase tracking-widest font-bold mb-2">12x de</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold">R$</span>
                  <span className="text-7xl font-black text-white">497</span>
                  <span className="text-2xl font-bold text-white/50">,00</span>
                </div>
                <p className="text-white/40 text-sm mt-4 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  No cartão de crédito sem comprometer seu limite
                </p>
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="text-white/60 mb-4">Ou à vista com desconto especial:</p>
                <p className="text-3xl font-black text-brand-gold">R$ 4.997,00</p>
              </div>

              <Button variant="whatsapp" size="lg" className="w-full mt-10" asChild>
                <a href="https://wa.me/5566999763455?text=Quero+garantir+minha+vaga+promocional">
                  Quero minha vaga agora
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
