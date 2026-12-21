
 'use client'

import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

const slides = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=88",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=88",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=88",
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="hero-showcase relative min-h-[650px] flex items-center bg-white pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* TEXTO */}
        <div className="space-y-7">
          <span className="inline-block bg-yellow-100 text-red-700 font-bold px-4 py-2 rounded-full text-sm">
            QUALIDADE E CONFIANÇA
          </span>

          <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
            Construindo seus projetos com
            <span className="text-red-600"> qualidade e confiança.</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            Tudo o que você precisa para construir, reformar e transformar. Conte com a gente!
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#produtos"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-4 rounded-lg transition"
            >
              Conheça nossos produtos
              <ArrowRight size={20} />
            </a>

            <a
              href="https://wa.me/?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-2 border-yellow-400 hover:bg-yellow-400 text-gray-800 font-bold px-6 py-4 rounded-lg transition"
            >
              <MessageCircle size={20} />
              Solicite um orçamento pelo WhatsApp
            </a>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <div className="w-12 h-1 bg-yellow-400 rounded-full" />
            <p className="text-sm text-gray-500">
              Sua construção começa aqui.
            </p>
          </div>
        </div>

        <div className="relative hero-carousel">
          {slides.map((slide, index) => (
            <img key={slide} src={slide} alt={index === 0 ? "Profissional trabalhando em uma obra" : "Construção e materiais"} className={`hero-slide ${active === index ? "hero-slide-active" : ""}`} />
          ))}
          <div className="hero-carousel-shade" />
          <div className="hero-carousel-caption">
            <span>Apresentação visual</span>
            <strong>Materiais para cada etapa da obra</strong>
          </div>
          <div className="hero-dots" aria-label="Selecionar imagem">
            {slides.map((_, index) => (
              <button key={index} type="button" className={active === index ? "active" : ""} onClick={() => setActive(index)} aria-label={`Mostrar imagem ${index + 1}`} />
            ))}
          </div>

          <div className="absolute -bottom-5 -left-5 bg-red-600 text-white p-5 rounded-xl shadow-xl">
            <p className="text-yellow-400 font-black text-2xl">
              QUALIDADE
            </p>
            <p className="text-sm">Em cada detalhe da sua obra.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
