import { Accordion } from "../ui/Accordion";

const faqItems = [
  {
    title: "Preciso ter experiência anterior com drones?",
    content: "Não. Nosso curso foi desenhado para levar você do absoluto zero até a operação profissional. Ensinamos desde os conceitos básicos até as manobras avançadas de pulverização e mapeamento."
  },
  {
    title: "Preciso levar meu próprio drone para o curso?",
    content: "Não é necessário. A Target Agrotech disponibiliza drones de última geração (DJI Agras e outros) para que todos os alunos realizem as práticas em campo com segurança."
  },
  {
    title: "O certificado é válido em todo o território nacional?",
    content: "Sim! Você receberá o certificado de conclusão e o CAAR, reconhecidos pelos órgãos competentes (MAPA) e válidos em todo o Brasil para operação profissional."
  },
  {
    title: "E se chover nos dias da aula prática?",
    content: "Drones não podem operar sob chuva forte. Caso ocorra, priorizamos a teoria e as práticas são reagendadas para o período mais próximo possível ou garantimos sua vaga na turma seguinte sem custo adicional."
  },
  {
    title: "Quais as formas de pagamento?",
    content: "Parcelamos em até 12x no cartão de crédito ou oferecemos desconto especial para pagamento à vista via PIX ou Boleto. Também trabalhamos com faturamento para empresas (PJ)."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Perguntas <span className="text-brand-green">Frequentes</span></h2>
          <p className="text-white/60 text-lg">Tire suas dúvidas antes de dar o próximo passo na sua carreira.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
