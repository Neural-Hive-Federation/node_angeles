import React, { useState } from 'react';
import { Prenda } from '../types';
import { ShoppingBag, Eye, Star, Check } from 'lucide-react';

interface Props {
  prenda: Prenda;
  onAddToCart: (prenda: Prenda, talla: string, color: string) => void;
  onQuickView: (prenda: Prenda) => void;
}

export const ProductCard: React.FC<Props> = ({ prenda, onAddToCart, onQuickView }) => {
  const [selectedTalla, setSelectedTalla] = useState<string>(prenda.tallas[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(prenda.colores[0]?.nombre || '');
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleAdd = () => {
    onAddToCart(prenda, selectedTalla, selectedColor);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1800);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#eaddd7] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* IMAGEN DE LA PRENDA */}
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100">
        <img
          src={prenda.imagenes[0]}
          alt={prenda.nombre}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* BADGES */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {prenda.badge && (
            <span
              className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm text-white ${
                prenda.badge === 'Bestseller'
                  ? 'bg-[#c49746]'
                  : prenda.badge === 'Nuevo'
                  ? 'bg-[#b76e79]'
                  : 'bg-[#1c1917]'
              }`}
            >
              {prenda.badge}
            </span>
          )}
          {prenda.precioAnteriorCOP && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-600 text-white shadow-sm">
              Oferta
            </span>
          )}
        </div>

        {/* BOTÓN VISTA RÁPIDA FLOTANTE */}
        <button
          onClick={() => onQuickView(prenda)}
          className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 backdrop-blur-md text-stone-800 hover:text-stone-950 hover:bg-white shadow-md transition-all sm:opacity-0 sm:group-hover:opacity-100 transform sm:translate-y-2 sm:group-hover:translate-y-0"
          title="Ver detalles de confección"
        >
          <Eye size={17} />
        </button>
      </div>

      {/* CONTENIDO DE LA TARJETA */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        {/* CATEGORÍA Y RATING */}
        <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5">
          <span className="uppercase tracking-widest text-[10px] font-semibold text-[#b76e79]">
            {prenda.categoriaLabel}
          </span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star size={12} fill="currentColor" />
            <span className="text-[11px] font-bold text-stone-600">{prenda.calificacion}</span>
          </div>
        </div>

        {/* NOMBRE */}
        <h3
          onClick={() => onQuickView(prenda)}
          className="font-serif text-base font-bold text-stone-900 group-hover:text-[#b76e79] transition-colors cursor-pointer leading-snug line-clamp-1"
        >
          {prenda.nombre}
        </h3>

        {/* TELA Y CORTE */}
        <p className="text-xs text-stone-500 line-clamp-1 mt-0.5 mb-3 font-light">
          {prenda.tela}
        </p>

        {/* SELECTOR DE COLOR INTERACTIVO */}
        <div className="mb-3">
          <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block mb-1">
            Color: <strong className="text-stone-700 font-semibold">{selectedColor}</strong>
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {prenda.colores.map((col) => (
              <button
                key={col.nombre}
                onClick={() => setSelectedColor(col.nombre)}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  selectedColor === col.nombre
                    ? 'border-[#1c1917] scale-110 shadow-sm'
                    : 'border-transparent hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.nombre}
              />
            ))}
          </div>
        </div>

        {/* SELECTOR DE TALLA INTERACTIVO */}
        <div className="mb-4">
          <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block mb-1">
            Talla:
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {prenda.tallas.map((talla) => (
              <button
                key={talla}
                onClick={() => setSelectedTalla(talla)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  selectedTalla === talla
                    ? 'bg-[#1c1917] text-white shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {talla}
              </button>
            ))}
          </div>
        </div>

        {/* PRECIO & BOTÓN AGREGAR */}
        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="font-serif text-lg font-bold text-stone-900 leading-none">
              {formatCOP(prenda.precioCOP)}
            </div>
            {prenda.precioAnteriorCOP && (
              <span className="text-xs text-stone-400 line-through">
                {formatCOP(prenda.precioAnteriorCOP)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-300 shadow-sm ${
              addedAnimation
                ? 'bg-emerald-600 text-white'
                : 'bg-[#b76e79] hover:bg-[#9e5661] text-white'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check size={14} />
                <span>¡Agregado!</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
