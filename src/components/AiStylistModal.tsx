import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, Check, ArrowRight } from 'lucide-react';
import { Prenda } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  prendas: Prenda[];
  onSelectPrenda: (prenda: Prenda) => void;
}

export const AiStylistModal: React.FC<Props> = ({
  isOpen,
  onClose,
  prendas,
  onSelectPrenda,
}) => {
  if (!isOpen) return null;

  const [preguntaActiva, setPreguntaActiva] = useState<number>(0);
  const [ocasion, setOcasion] = useState<string>('');
  const [estilo, setEstilo] = useState<string>('');
  const [recomendaciones, setRecomendaciones] = useState<Prenda[]>([]);

  const handleSeleccionarOcasion = (opc: string) => {
    setOcasion(opc);
    setPreguntaActiva(1);
  };

  const handleSeleccionarEstilo = (opc: string) => {
    setEstilo(opc);
    // Filtrar prendas recomendadas
    let recs: Prenda[] = [];
    if (opc === 'elegante' || ocasion === 'evento') {
      recs = prendas.filter((p) => p.categoria === 'vestidos' || p.categoria === 'enterizos');
    } else if (opc === 'casual') {
      recs = prendas.filter((p) => p.categoria === 'blusas' || p.categoria === 'casual');
    } else {
      recs = prendas.filter((p) => p.destacada);
    }
    setRecomendaciones(recs.slice(0, 3));
    setPreguntaActiva(2);
  };

  const handleReset = () => {
    setPreguntaActiva(0);
    setOcasion('');
    setEstilo('');
    setRecomendaciones([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 p-6 sm:p-8">
        {/* BOTÓN CERRAR */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-100 text-stone-500 transition"
        >
          <X size={18} />
        </button>

        {/* CABECERA */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-[#f2e8e5] text-[#b76e79] flex items-center justify-center border border-[#d2bab0]">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <span>Beatriz — Asesora de Estilo</span>
              <span className="text-[10px] font-sans uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                Online IA
              </span>
            </h3>
            <p className="text-xs text-stone-500">
              Personal Shopper & Recomendador inteligente de Ángeles
            </p>
          </div>
        </div>

        {/* PASO 1: OCASIÓN */}
        {preguntaActiva === 0 && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-[#faf7f2] p-4 rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                ¡Hola hermosa! 🌸 Cuéntame, <strong>¿para qué ocasión estás buscando tu outfit hoy?</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <button
                onClick={() => handleSeleccionarOcasion('evento')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>💍 Evento Especial, Grado o Matrimonio</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleSeleccionarOcasion('trabajo')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>💼 Trabajo, Reunión o Look Ejecutivo Sastreado</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleSeleccionarOcasion('casual')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>☀️ Salida de Fin de Semana o Look Fresco de Día</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 2: ESTILO */}
        {preguntaActiva === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-[#faf7f2] p-4 rounded-2xl border border-stone-200">
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                Perfecto para esa ocasión. <strong>¿Qué tipo de silueta te hace sentir más cómoda y empoderada?</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <button
                onClick={() => handleSeleccionarEstilo('elegante')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>✨ Silueta Ceñida y Sofisticada (Vestidos o Enterizos)</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleSeleccionarEstilo('casual')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>🍃 Silueta Fluida y Holgada (Lino, Blusas y Pantalón Palazzo)</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleSeleccionarEstilo('moderno')}
                className="w-full text-left p-3.5 rounded-2xl bg-white hover:bg-[#f2e8e5] border border-stone-200 hover:border-[#b76e79] transition text-xs font-semibold text-stone-800 flex items-center justify-between group"
              >
                <span>🔥 Set Coordinado de 2 Piezas (Chaleco + Palazzo)</span>
                <ArrowRight size={14} className="text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* PASO 3: RESULTADOS RECOMENDADOS */}
        {preguntaActiva === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-[#f0fdf4] p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
              <Check size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
              <div>
                <strong>¡He seleccionado estos 3 diseños de Ángeles para ti!</strong>
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  Estudiados para tu ocasión y con la confección de mejor caída de nuestro taller.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {recomendaciones.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectPrenda(p);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-3 bg-stone-50 hover:bg-[#f2e8e5] rounded-2xl border border-stone-200 cursor-pointer transition"
                >
                  <img
                    src={p.imagenes[0]}
                    alt={p.nombre}
                    className="w-14 h-18 rounded-xl object-cover object-top flex-shrink-0"
                  />
                  <div className="flex-grow">
                    <span className="text-[10px] font-bold text-[#b76e79] uppercase">
                      {p.categoriaLabel}
                    </span>
                    <h4 className="font-serif text-xs font-bold text-stone-900 leading-snug">
                      {p.nombre}
                    </h4>
                    <span className="text-xs font-bold text-stone-800 mt-1 block">
                      ${p.precioCOP.toLocaleString('es-CO')} COP
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#b76e79] px-2 py-1 bg-white rounded-lg border border-stone-200">
                    Ver →
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handleReset}
                className="text-xs text-stone-500 hover:text-stone-800 underline"
              >
                Volver a consultar
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-[#1c1917] text-white text-xs font-semibold"
              >
                Ver Catálogo Completo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
