import React from 'react';
import { Sparkles, ShieldCheck, Truck, Scissors, ArrowDown } from 'lucide-react';

interface Props {
  onExploreClick: () => void;
  onOpenAiStylist: () => void;
}

export const Hero: React.FC<Props> = ({ onExploreClick, onOpenAiStylist }) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:py-20 bg-gradient-to-b from-[#faf7f2] via-[#f7eee9] to-[#faf7f2]">
      {/* DECORACIÓN DE FONDO */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#f2e8e5]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#d4a59a]/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* TEXTO IZQUIERDA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f2e8e5] text-[#7e424c] text-xs font-semibold uppercase tracking-wider border border-[#d2bab0]/60">
              <Sparkles size={13} className="text-[#b76e79]" />
              <span>Nueva Colección Exclusiva 2026</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1c1917] leading-[1.15]">
              Moda con Alma & <br />
              <span className="italic font-normal text-[#b76e79]">Diseños Propios</span> para Ti.
            </h1>

            <p className="text-base sm:text-lg text-[#57534e] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              En <strong>Ángeles</strong> cada prenda nace desde el patronaje y la confección minuciosa. Moldería estudiada para que te sientas segura, telas de tacto celestial y siluetas auténticas que no encontrarás en ningún centro comercial genérico.
            </p>

            {/* BOTONES CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1c1917] hover:bg-[#2d2829] text-white font-semibold text-sm shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Explorar Catálogo</span>
                <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenAiStylist}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-[#f2e8e5] text-[#7e424c] font-semibold text-sm border border-[#d2bab0] shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
              >
                <Sparkles size={16} className="text-[#b76e79]" />
                <span>Asesora de Estilo IA</span>
              </button>
            </div>

            {/* PUNTOS DE CONFIANZA */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#eaddd7]/80 max-w-xl mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1c1917]">
                  <Scissors size={15} className="text-[#b76e79]" />
                  <span>Confección Propia</span>
                </div>
                <span className="text-[11px] text-[#78716c] mt-0.5">Cero moldería genérica</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1c1917]">
                  <Truck size={15} className="text-[#b76e79]" />
                  <span>Envíos Seguros</span>
                </div>
                <span className="text-[11px] text-[#78716c] mt-0.5">A toda Colombia</span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1c1917]">
                  <ShieldCheck size={15} className="text-[#b76e79]" />
                  <span>Garantía de Calidad</span>
                </div>
                <span className="text-[11px] text-[#78716c] mt-0.5">Telas seleccionadas</span>
              </div>
            </div>
          </div>

          {/* FOTOS DERECHA (COLLAGE MODA) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md">
              {/* IMAGEN PRINCIPAL */}
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
                  alt="Ángeles Colección Alta Costura"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* TARJETA FLOTANTE 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-stone-200/80 max-w-[210px] hidden sm:block">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
                    Confección en Taller
                  </span>
                </div>
                <p className="text-xs font-semibold text-stone-900 leading-snug">
                  Vestidos a la medida y sets coordinados en lino y seda
                </p>
              </div>

              {/* TARJETA FLOTANTE 2 */}
              <div className="absolute -top-4 -right-4 bg-[#1c1917] text-white p-3.5 rounded-2xl shadow-xl max-w-[170px] hidden sm:block">
                <div className="text-gold font-serif text-lg font-bold">100%</div>
                <div className="text-[10px] text-stone-300 uppercase tracking-wider font-semibold">
                  Diseño Colombiano
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
