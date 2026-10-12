/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import SafeImage from "./SafeImage";
import { CDN_IMAGES } from "../data/images";

export const COMPLETED_JOBS = [
  {
    title: "Persiana Double Vision em residência no Cabral",
    category: "Double Vision",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8tL94EjoBOCaVVHUcjwBPPdejUC7kyQ36SwvfqUlPvw&s=10",
    location: "Cabral, Curitiba"
  },
  {
    title: "Persiana Rolô Blackout em apartamento no Batel",
    category: "Rolô Blackout",
    image: CDN_IMAGES.blackout,
    location: "Batel, Curitiba"
  },
  {
    title: "Veneziana de Alumínio Automatizada no Ecoville",
    category: "Venezianas",
    image: CDN_IMAGES.automacao,
    location: "Ecoville, Curitiba"
  },
  {
    title: "Cortina de Tecido com Trilho Suiço no Centro Cívico",
    category: "Cortinas",
    image: CDN_IMAGES.cortinasGeral,
    location: "Centro Cívico, Curitiba"
  },
  {
    title: "Persiana Romana em escritório no Juvevê",
    category: "Romana",
    image: "https://images.unsplash.com/photo-1631345346020-f9ca0902f5be?w=1200&q=80&auto=format&fit=crop",
    location: "Juvevê, Curitiba"
  },
  {
    title: "Instalação técnica especializada no Hauer",
    category: "Manutenção",
    image: CDN_IMAGES.tecnico,
    location: "Hauer, Curitiba"
  }
];

export const ServicosFeitos: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-600 uppercase mb-3 bg-blue-50 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            Portfólio em Curitiba e Região
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight mb-4">
            Projetos reais instalados por nossa equipe
          </h2>
          <p className="text-slate-600 text-lg">
            Conheça alguns dos nossos trabalhos recentes entregues com fabricação própria e instalação especializada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COMPLETED_JOBS.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-slate-100 flex flex-col group"
            >
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <SafeImage
                  src={job.image}
                  alt={job.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
                  {job.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider block mb-1">
                    {job.location}
                  </span>
                  <h3 className="font-serif text-lg text-slate-900 leading-snug">
                    {job.title}
                  </h3>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-600 font-medium">
                  <span>Padrão Nova's Persianas</span>
                  <span className="text-blue-600 group-hover:translate-x-1 transition-transform">Ver detalhes &rarr;</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicosFeitos;
