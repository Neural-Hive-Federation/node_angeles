import React from 'react';
import { Prenda } from '../types';
import { CATEGORIAS } from '../data/prendas';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

interface Props {
  prendas: Prenda[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortBy: 'popular' | 'menor_precio' | 'mayor_precio';
  setSortBy: (sort: 'popular' | 'menor_precio' | 'mayor_precio') => void;
  onAddToCart: (prenda: Prenda, talla: string, color: string) => void;
  onQuickView: (prenda: Prenda) => void;
}

export const CatalogSection: React.FC<Props> = ({
  prendas,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onAddToCart,
  onQuickView,
}) => {
  return (
    <section id="catalogo" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* CABECERA DE SECCIÓN */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#eaddd7]">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-[#b76e79] mb-2">
            <Sparkles size={14} />
            <span>Catálogo Exclusivo</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight">
            Nuestros Diseños Propios
          </h2>
          <p className="text-stone-500 text-sm mt-1 max-w-xl font-light">
            Explora las creaciones de taller de <strong>Ángeles</strong>. Confección en tirajes limitados para garantizar originalidad y acabados de primera.
          </p>
        </div>

        {/* ORDENAR POR */}
        <div className="flex items-center gap-3 self-start md:self-end">
          <SlidersHorizontal size={16} className="text-stone-400" />
          <span className="text-xs text-stone-500 font-medium">Ordenar por:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-[#eaddd7] rounded-xl px-3 py-1.5 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#b76e79] shadow-sm"
          >
            <option value="popular">Más Populares & Valorados</option>
            <option value="menor_precio">Menor Precio</option>
            <option value="mayor_precio">Mayor Precio</option>
          </select>
        </div>
      </div>

      {/* TABS DE CATEGORÍAS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {CATEGORIAS.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                isActive
                  ? 'bg-[#1c1917] text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-[#f2e8e5] border border-[#eaddd7]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* MENSAJE DE BÚSQUEDA ACTIVA */}
      {searchQuery && (
        <div className="mb-6 flex items-center justify-between bg-stone-100 p-3 rounded-xl text-xs text-stone-600">
          <span>
            Resultados de búsqueda para: <strong>"{searchQuery}"</strong> ({prendas.length} prendas)
          </span>
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-[#b76e79] hover:underline"
          >
            Limpiar búsqueda
          </button>
        </div>
      )}

      {/* GRID DE PRENDAS */}
      {prendas.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {prendas.map((prenda) => (
            <ProductCard
              key={prenda.id}
              prenda={prenda}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 max-w-md mx-auto">
          <p className="font-serif text-xl font-bold text-stone-800 mb-2">No encontramos prendas</p>
          <p className="text-sm text-stone-500 mb-4">
            Prueba buscando con otro término o selecciona otra categoría de nuestro catálogo.
          </p>
          <button
            onClick={() => {
              setActiveCategory('todos');
              setSearchQuery('');
            }}
            className="px-5 py-2.5 rounded-full bg-[#1c1917] text-white text-xs font-semibold"
          >
            Ver Todas las Prendas
          </button>
        </div>
      )}
    </section>
  );
};
