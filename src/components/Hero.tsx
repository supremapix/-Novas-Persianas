/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, Eye } from "lucide-react";
import { HERO_SLIDES } from "../data";
import SafeImage from "./SafeImage";

interface HeroProps {
  highContrast: boolean;
}

export default function Hero({ highContrast }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const scrollToProducts = () => {
    const el = document.getElementById("modelos");
    if (el) {
      const headerOffset = 125;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="hero"
      className="relative w-full overflow-hidden"
      aria-label="Destaques e Ofertas de Persianas"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      <div className="relative h-[560px] sm:h-[580px] md:h-[580px] lg:h-[640px] w-full bg-stone-900">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          const isFirst = idx === 0;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              {/* Background image: eager loading for all slides, high fetchPriority for first slide */}
              <SafeImage
                src={slide.image}
                alt={slide.title}
                loading="eager"
                fetchPriority={isFirst ? "high" : undefined}
                containerClassName="absolute inset-0 w-full h-full z-0"
                className="w-full h-full object-cover scale-105 transition-transform duration-1000"
              />

              {/* Light overlay: gradient from left on desktop, soft dark overlay on mobile */}
              <div className="absolute inset-0 z-10 bg-black/50 md:bg-transparent md:bg-gradient-to-r md:from-black/70 md:via-black/40 md:to-transparent" />

              {/* Content overlay */}
              <div className="absolute inset-0 z-20 flex items-center pb-12 md:pb-0">
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 w-full">
                  <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
                    
                    <span className="inline-block text-xs font-bold tracking-widest text-brand-blue uppercase mb-3">
                      Fábrica e Showroom no Hauer · Curitiba
                    </span>

                    {isFirst ? (
                      <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.15] mb-5 ${
                        highContrast ? "text-yellow-300" : "text-white"
                      }`}>
                        {slide.title}
                      </h1>
                    ) : (
                      <p className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.15] mb-5 ${
                        highContrast ? "text-yellow-300" : "text-white"
                      }`}>
                        {slide.title}
                      </p>
                    )}

                    <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed mb-8 max-w-xl mx-auto md:mx-0">
                      {slide.description}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3.5 w-full max-w-sm sm:max-w-none mx-auto">
                      <a
                        href={slide.secondaryLink || "https://api.whatsapp.com/send/?phone=5541999311491&text=Ol%C3%A1%21%20Vim%20do%20an%C3%BAncio%20da%20Suprema%20M%C3%ADdia%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full sm:w-auto px-6 py-3.5 rounded-lg font-bold text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 hover:scale-105 transition-all duration-200 min-h-[48px] ${
                          highContrast 
                            ? "bg-yellow-400 text-black border-2 border-black" 
                            : "bg-brand-blue text-white hover:bg-brand-blue-hover"
                        }`}
                        aria-label="Fale conosco via WhatsApp"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        <span>Falar com especialista</span>
                      </a>

                      <button
                        onClick={scrollToProducts}
                        className={`w-full sm:w-auto px-6 py-3.5 rounded-lg font-bold text-sm tracking-wide shadow-lg flex items-center justify-center gap-2 cursor-pointer border-2 hover:scale-105 transition-all duration-200 min-h-[48px] ${
                          highContrast 
                            ? "bg-black text-yellow-400 border-yellow-400" 
                            : "border-white/80 text-white hover:bg-white hover:text-stone-900"
                        }`}
                        aria-label="Ver Modelos de Persianas no Catálogo"
                      >
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>Ver modelos</span>
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Navigation Arrows - Hidden on mobile */}
        <button
          onClick={handlePrev}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer border border-white/20"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white items-center justify-center transition-colors cursor-pointer border border-white/20"
          aria-label="Próximo slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Indicators positioned clearly below action buttons */}
        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? "w-8 bg-brand-blue" : "w-2.5 bg-white/50 hover:bg-white"
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
