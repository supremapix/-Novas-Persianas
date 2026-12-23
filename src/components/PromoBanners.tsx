/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Sparkles, BookOpen } from "lucide-react";
import { CDN_IMAGES } from "../data/images";
import SafeImage from "./SafeImage";

interface PromoBannersProps {
  highContrast: boolean;
  type: "top-categories" | "choose-ideal";
  onSelectCategory?: (category: string) => void;
}

export default function PromoBanners({ highContrast, type, onSelectCategory }: PromoBannersProps) {
  
  if (type === "top-categories") {
    const categories = [
      { name: "Linha Rolô", img: CDN_IMAGES.rolo, tag: "Mais vendida" },
      { name: "Linha Romana", img: "https://acdn-us.mitiendanube.com/stores/005/970/332/products/f06d1574beab16a371afd70c5282b588-5540c42ad17a471de217454644440971-480-0.webp", tag: "Elegante e sofisticada" },
      { name: "Double Vision", img: CDN_IMAGES.translucida, tag: "Controle de luz" },
      { name: "Painel & Vertical", img: "https://www.arquiprojeto.art.br/wp-content/uploads/2020/04/Cortina-painel-blackout-quarto.jpg", tag: "Grandes vãos" }
    ];

    const handleCategoryClick = (catName: string) => {
      if (onSelectCategory) {
        const filterName = catName.replace("Linha ", "");
        onSelectCategory(filterName);

        const el = document.getElementById("modelos");
        if (el) {
          const headerOffset = 125;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
      }
    };

    return (
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
        className={`py-12 md:py-16 px-4 border-b ${
          highContrast ? "bg-black text-white border-white" : "bg-slate-50"
        }`}
        aria-labelledby="categories-banner-title"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold tracking-widest text-brand-blue uppercase mb-2 block">
              Categorias em Destaque
            </span>
            <h2 id="categories-banner-title" className={`text-2xl md:text-3xl font-extrabold mb-2 font-display tracking-tight ${
              highContrast ? "text-yellow-300" : "text-slate-900"
            }`}>
              Nossas linhas mais procuradas
            </h2>
            <p className="text-base text-slate-500 font-medium">
              Clique em uma das linhas abaixo para filtrar nosso catálogo de modelos instantaneamente.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => handleCategoryClick(cat.name)}
                className={`relative rounded-2xl overflow-hidden h-72 border text-left group cursor-pointer transition-transform duration-300 hover:scale-[1.02] focus:ring-4 focus:ring-brand-blue ${
                  highContrast ? "border-white bg-black" : "border-slate-100 shadow-sm"
                }`}
                aria-label={`Filtrar catálogo por ${cat.name}`}
              >
                <SafeImage 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-brand-blue/90 mb-2 inline-block ${
                    highContrast ? "bg-yellow-400 text-black font-extrabold" : ""
                  }`}>
                    {cat.tag}
                  </span>
                  <h3 className="text-xl font-bold font-display tracking-tight leading-tight group-hover:underline">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-slate-300 font-medium block mt-1">Ver modelos disponíveis →</span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </motion.section>
    );
  }

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
      className={`py-12 md:py-16 px-4 ${
        highContrast ? "bg-black text-white border-b border-white" : "bg-brand-dark text-white border-y border-slate-800"
      }`}
      aria-label="Campanha de Orçamento Personalizado"
    >
      <div className="max-w-5xl mx-auto text-center">
        
        <div className="inline-flex items-center gap-1.5 bg-white/5 text-brand-blue font-bold px-4 py-1.5 rounded-full text-xs uppercase mb-6 border border-white/10">
          <Sparkles className="w-4 h-4 text-brand-blue" />
          <span>Atendimento prático para o seu espaço</span>
        </div>

        <h2 className={`text-3xl md:text-4xl font-extrabold mb-6 font-display tracking-tight leading-tight ${
          highContrast ? "text-yellow-300" : "text-white"
        }`}>
          Dúvidas sobre qual o modelo ideal para sua janela?
        </h2>

        <p className="text-base md:text-lg text-slate-300 font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
          Nós levamos todos os mostruários de tecidos e fazemos a medição técnica gratuita na sua casa! Agende uma visita sem compromisso em qualquer bairro de Curitiba.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-left">
          
          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 flex items-start gap-4">
            <span className="text-lg bg-brand-blue rounded-full w-9 h-9 flex items-center justify-center font-bold text-white shrink-0">1</span>
            <div>
              <h3 className="font-bold text-base mb-1">Agende no WhatsApp</h3>
              <p className="text-sm text-slate-400">Escolha o dia e hora que melhor se adaptam à sua rotina diária.</p>
            </div>
          </div>

          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 flex items-start gap-4">
            <span className="text-lg bg-brand-blue rounded-full w-9 h-9 flex items-center justify-center font-bold text-white shrink-0">2</span>
            <div>
              <h3 className="font-bold text-base mb-1">Mostruários em casa</h3>
              <p className="text-sm text-slate-400">Veja e toque nos tecidos (Blackout, Translúcido, Solar) no seu próprio ambiente.</p>
            </div>
          </div>

          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-800 flex items-start gap-4">
            <span className="text-lg bg-brand-blue rounded-full w-9 h-9 flex items-center justify-center font-bold text-white shrink-0">3</span>
            <div>
              <h3 className="font-bold text-base mb-1">Medição e preço</h3>
              <p className="text-sm text-slate-400">Tiramos as medidas certas e fazemos seu orçamento na hora, sem surpresas.</p>
            </div>
          </div>

        </div>

        <a
          href="https://api.whatsapp.com/send/?phone=5541999311491&text=Ol%C3%A1%21%20Vim%20do%20an%C3%BAncio%20da%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm tracking-wide shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer ${
            highContrast 
              ? "bg-yellow-400 text-black border-2 border-black" 
              : "bg-brand-blue hover:bg-brand-blue-hover text-white"
          }`}
          aria-label="Agendar Visita Técnica pelo WhatsApp"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Agendar visita gratuita</span>
        </a>

        <div className="text-xs text-slate-400 font-medium mt-4">
          * Sem taxa de visita técnica em Curitiba • Atendimento especializado para a terceira idade
        </div>

      </div>
    </motion.section>
  );
}
