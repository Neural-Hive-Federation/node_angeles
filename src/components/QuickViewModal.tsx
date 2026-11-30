import React, { useState } from 'react';
import { Prenda } from '../types';
import { X, Star, Check, ShoppingBag, ShieldCheck, Ruler, Sparkles } from 'lucide-react';

interface Props {
  prenda: Prenda | null;
  onClose: () => void;
  onAddToCart: (prenda: Prenda, talla: string, color: string) => void;
}

export const QuickViewModal: React.FC<Props> = ({ prenda, onClose, onAddToCart }) => {
  if (!prenda) return null;

  const [selectedTalla, setSelectedTalla] = useState<string>(prenda.tallas[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(prenda.colores[0]?.nombre || '');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [added, setAdded] = useState<boolean>(false);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleAdd = () => {
    onAddToCart(prenda, selectedTalla, selectedColor);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col md:flex-row">
        {/* BOTÓN CERRAR */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-md transition"
        >
          <X size={20} />
        </button>

        {/* COLUMNA FOTO */}
        <div className="md:w-1/2 bg-stone-100 flex flex-col">
          <div className="aspect-[3/4] w-full overflow-hidden relative">
            <img
              src={prenda.imagenes[activeImageIndex] || prenda.imagenes[0]}
              alt={prenda.nombre}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {prenda.imagenes.length > 1 && (
            <div className="p-3 flex gap-2 justify-center bg-stone-50 border-t border-stone-200">
              {prenda.imagenes.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-12 h-14 rounded-lg overflow-hidden border-2 transition ${
                    activeImageIndex === idx ? 'border-[#b76e79]' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* COLUMNA DETALLES */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#b76e79] px-2.5 py-0.5 rounded-full bg-[#f2e8e5]">
                {prenda.categoriaLabel}
              </span>
              {prenda.badge && (
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-700 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200">
                  {prenda.badge}
                </span>
              )}
            </div>

            <h2 className="font-serif text-2xl font-bold text-stone-900 leading-tight">
              {prenda.nombre}
            </h2>

            <div className="flex items-center gap-2 mt-2 mb-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs text-stone-500 font-medium">
                {prenda.calificacion} ({prenda.numResenas} clientas satisfechas)
              </span>
            </div>

            {/* PRECIO */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-serif text-2xl font-bold text-stone-900">
                {formatCOP(prenda.precioCOP)}
              </span>
              {prenda.precioAnteriorCOP && (
                <span className="text-sm text-stone-400 line-through">
                  {formatCOP(prenda.precioAnteriorCOP)}
                </span>
              )}
            </div>

            {/* DESCRIPCIÓN */}
            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              {prenda.descripcion}
            </p>

            {/* TELA Y CONFECCIÓN */}
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80 mb-5 text-xs text-stone-600 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-stone-800">
                <Sparkles size={13} className="text-[#b76e79]" />
                <span>Composición & Taller:</span>
              </div>
              <p className="pl-4 text-[11px] text-stone-500">{prenda.tela}</p>
            </div>

            {/* COLOR */}
            <div className="mb-4">
              <span className="text-xs font-bold text-stone-700 block mb-1.5">
                Color Seleccionado: <strong className="text-[#b76e79]">{selectedColor}</strong>
              </span>
              <div className="flex gap-2">
                {prenda.colores.map((col) => (
                  <button
                    key={col.nombre}
                    onClick={() => setSelectedColor(col.nombre)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border transition ${
                      selectedColor === col.nombre
                        ? 'border-[#1c1917] bg-stone-100 font-bold'
                        : 'border-stone-200 text-stone-600'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full inline-block border border-black/10"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span>{col.nombre}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* TALLA */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold text-stone-700">Talla Disponible:</span>
                <span className="text-[11px] text-stone-400 flex items-center gap-1">
                  <Ruler size={12} /> Moldería Colombiana Exacta
                </span>
              </div>
              <div className="flex gap-2">
                {prenda.tallas.map((talla) => (
                  <button
                    key={talla}
                    onClick={() => setSelectedTalla(talla)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      selectedTalla === talla
                        ? 'bg-[#1c1917] text-white border-[#1c1917] shadow-sm'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {talla}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* BOTÓN ACCIÓN */}
          <div className="pt-4 border-t border-stone-100">
            <button
              onClick={handleAdd}
              className={`w-full py-3.5 rounded-full font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#b76e79] hover:bg-[#9e5661] text-white'
              }`}
            >
              {added ? (
                <>
                  <Check size={18} />
                  <span>¡Prenda agregada a tu bolsa!</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  <span>Agregar a la Bolsa ({formatCOP(prenda.precioCOP)})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
