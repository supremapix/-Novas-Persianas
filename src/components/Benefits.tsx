/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface BenefitsProps {
  highContrast: boolean;
  type: "primary" | "secondary";
}

export default function Benefits({ highContrast, type }: BenefitsProps) {
  if (type === "primary") {
    const processSteps = [
      {
        number: "01",
        title: "Visita com showroom móvel e trena a laser",
        description: "Levamos todas as amostras de tecidos e mostruários reais diretamente à sua residência ou empresa em Curitiba."
      },
      {
        number: "02",
        title: "Orçamento na hora",
        description: "Calculamos medidas milimétricas e apresentamos propostas transparentes sem compromisso."
      },
      {
        number: "03",
        title: "Fabricação própria no Hauer",
        description: "Produzimos com rigor industrial na nossa sede na Rua Frei Henrique de Coimbra, 1750."
      },
      {
        number: "04",
        title: "Instalação pela nossa equipe",
        description: "Equipe técnica própria especializada para uma instalação rápida, limpa e com garantia total."
      }
    ];

    return (
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className={`py-12 md:py-16 px-5 sm:px-6 lg:px-8 border-b blind-slats-pattern ${
          highContrast ? "bg-black text-white border-white" : "bg-white"
        }`}
        aria-label="Como trabalhamos"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest text-brand-blue uppercase mb-2 block">
              Processo Exclusivo
            </span>
            <h2 className={`text-3xl md:text-4xl font-black tracking-tight font-display ${
              highContrast ? "text-yellow-300" : "text-slate-900"
            }`}>
              Como trabalhamos para você
            </h2>
            <p className="mt-3 text-slate-600 font-medium">
              Do primeiro contato à instalação final, cuidamos de cada detalhe com atendimento direto e humanizado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div 
                key={index}
                className={`p-6 rounded-lg border relative flex flex-col justify-between transition-all duration-300 hover:shadow-md ${
                  highContrast 
                    ? "bg-stone-950 border-white text-white" 
                    : "bg-slate-50/80 border-slate-200/80 hover:border-brand-blue"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl md:text-4xl font-black font-display text-brand-blue">
                      {step.number}
                    </span>
                    <div className="w-10 h-1 rounded-full bg-brand-blue/30" />
                  </div>
                  <h3 className={`text-lg font-bold mb-2 font-display ${
                    highContrast ? "text-yellow-300" : "text-slate-900"
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    );
  }

  // Secondary type: Faixa horizontal compacta sem cards e sem ícones
  const commitments = [
    "Medição grátis",
    "Até 10x sem juros",
    "Garantia de fábrica",
    "Equipe própria"
  ];

  return (
    <section 
      className={`py-6 md:py-8 px-5 sm:px-6 lg:px-8 border-t border-b blind-slats-pattern ${
        highContrast ? "bg-black text-white border-white" : "bg-slate-900 text-white border-slate-800"
      }`}
      aria-label="Nossos compromissos de qualidade"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
          <span className="text-xs font-bold tracking-widest text-brand-blue uppercase shrink-0">
            Nossos compromissos:
          </span>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-6 text-sm sm:text-base font-semibold">
            {commitments.map((item, index) => (
              <React.Fragment key={index}>
                <span className="whitespace-nowrap">{item}</span>
                {index < commitments.length - 1 && (
                  <span className="text-brand-blue font-bold px-1 select-none" aria-hidden="true">
                    ―
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
