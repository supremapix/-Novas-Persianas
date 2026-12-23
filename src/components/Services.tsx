/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Wrench, CheckCircle } from "lucide-react";
import { SERVICES } from "../data";
import SafeImage from "./SafeImage";
import { CDN_IMAGES } from "../data/images";

interface ServicesProps {
  highContrast: boolean;
}

export default function Services({ highContrast }: ServicesProps) {
  const getWhatsAppServiceLink = (serviceName: string) => {
    const text = encodeURIComponent(
      `Olá! Vim do anúncio da Suprema Mídia e gostaria de solicitar o serviço de: *${serviceName}*`
    );
    return `https://api.whatsapp.com/send/?phone=5541999311491&text=${text}`;
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      id="servicos"
      className={`py-12 md:py-20 px-5 sm:px-6 lg:px-8 border-b blind-slats-pattern ${
        highContrast ? "bg-black text-white border-white" : "bg-white"
      }`}
      aria-labelledby="services-title"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 text-brand-blue font-bold px-3 py-1 rounded-full text-xs uppercase mb-3 border border-brand-blue/20">
            <Wrench className="w-3.5 h-3.5 text-brand-blue" />
            <span>Serviços Especializados</span>
          </div>
          <h2 id="services-title" className={`text-3xl md:text-5xl font-black mb-4 font-display tracking-tight leading-tight ${
            highContrast ? "text-yellow-300" : "text-slate-900"
          }`}>
            Lavagem, conserto e reinstalação
          </h2>
          <p className="text-base text-slate-600 font-medium leading-relaxed">
            Nossa equipe técnica própria cuida de cada detalhe com medição técnica, manutenção preventiva e higienização profunda.
          </p>
        </div>

        {/* Editorial Layout: Photo on one side, numbered list 01-02-03 on the other */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Side Photo: Técnico de Persianas */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-lg border border-slate-100 group">
              <SafeImage
                src={CDN_IMAGES.tecnico}
                alt="Técnico especialista em instalação e manutenção de persianas em Curitiba"
                className="w-full h-[380px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <span className="text-xs font-bold tracking-widest text-brand-blue uppercase block mb-1">
                    Equipe Técnica Própria
                  </span>
                  <p className="text-sm font-medium text-slate-200">
                    Atendimento especializado sem terceirização em toda Curitiba e Região Metropolitana.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Numbered Editorial List 01-02-03 */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-8">
            {SERVICES.map((service, index) => {
              const numStr = `0${index + 1}`;
              return (
                <div 
                  key={service.id}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 pb-6 border-b border-slate-100 last:border-0 last:pb-0"
                >
                  <span className="text-3xl sm:text-4xl font-black font-display text-brand-blue shrink-0">
                    {numStr}
                  </span>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold font-display mb-2 ${
                      highContrast ? "text-yellow-300" : "text-slate-900"
                    }`}>
                      {service.name}
                    </h3>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
                      {service.details.slice(0, 3).map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <CheckCircle className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                    <a
                      href={getWhatsAppServiceLink(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue hover:text-brand-blue-hover transition-colors"
                      aria-label={`Solicitar ${service.name} no WhatsApp`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Agendar pelo WhatsApp &rarr;</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Informative Tip */}
        <div className={`mt-12 p-6 rounded-lg border flex flex-col md:flex-row gap-4 items-center ${
          highContrast ? "bg-black border-white" : "bg-slate-50 border-slate-200/80"
        }`}>
          <span className="text-3xl text-brand-blue">💡</span>
          <div className="text-center md:text-left">
            <h4 className={`text-sm font-bold mb-1 ${
              highContrast ? "text-yellow-300" : "text-slate-900"
            }`}>
              Dica de conservação
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Higienizar suas persianas a cada 12 meses ajuda a prevenir alergias respiratórias e conserva o tecido e os mecanismos por muito mais tempo.
            </p>
          </div>
        </div>

      </div>
    </motion.section>
  );
}
