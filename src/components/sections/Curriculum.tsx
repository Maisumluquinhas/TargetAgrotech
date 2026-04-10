import { motion } from "motion/react";

const modules = [
  { num: "01", title: "Legislação e Segurança", desc: "Regulamentações ANAC, DECEA e MAPA para operar dentro da lei." },
  { num: "02", title: "Hardware e Manutenção", desc: "Conheça cada componente, baterias e como manter o equipamento em dia." },
  { num: "03", title: "Software de Planejamento", desc: "Criação de missões automáticas, mapeamento e perímetros de precisão." },
  { num: "04", title: "Tecnologia de Aplicação", desc: "Pontas de pulverização, deriva, gotas e preparo de calda profissional." },
  { num: "05", title: "Pilotagem em Modo Manual", desc: "Controle total para situações de emergência e obstáculos complexos." },
  { num: "06", title: "Calibragem e Sensores", desc: "Radar de obstáculos, RTK e sensores de vazão para máxima eficiência." },
];

export function Curriculum() {
  return (
    <section id="conteudo" className="py-24 bg-brand-green/[0.02]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Conteúdo <span className="text-brand-green">Programático</span></h2>
          <p className="text-white/60 text-lg">Uma jornada intensiva de 3 dias com 24h de carga horária total para formar especialistas.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5"
            >
              <span className="text-3xl font-black text-brand-green/30">{module.num}</span>
              <div>
                <h4 className="text-lg font-bold mb-2">{module.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed">{module.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
