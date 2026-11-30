import React from 'react';
import { ShoppingBag, Search, Sparkles, MessageCircle, Menu, X } from 'lucide-react';

interface Props {
  totalItemsEnCarrito: number;
  totalPrecioCOP: number;
  onOpenCart: () => void;
  onOpenAiStylist: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export const Navbar: React.FC<Props> = ({
  totalItemsEnCarrito,
  totalPrecioCOP,
  onOpenCart,
  onOpenAiStylist,
  searchQuery,
  setSearchQuery,
  setActiveCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <>
      {/* BARRA SUPERIOR ANUNCIO */}
      <div className="bg-[#1c1917] text-[#f2e8e5] text-xs py-2 px-4 text-center font-medium tracking-wide flex justify-center items-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#c49746] animate-pulse"></span>
        <span>
          Envíos a toda Colombia | Confección 100% propia y garantizada | Atención directa por WhatsApp
        </span>
      </div>

      {/* NAVBAR PRINCIPAL */}
      <header className="sticky top-0 z-40 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#eaddd7] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* BOTÓN MÓVIL MENU */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 hover:text-stone-900 hover:bg-stone-200/50"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* LOGOTIPO ÁNGELES */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex flex-col">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1c1917] flex items-center gap-2">
                ÁNGELES
                <span className="text-xs font-sans tracking-widest text-[#b76e79] font-semibold uppercase px-2 py-0.5 rounded-full bg-[#f2e8e5]">
                  Boutique
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#78716c] font-medium -mt-1">
                Diseño & Confección de Ropa
              </span>
            </a>
          </div>

          {/* BUSCADOR DESKTOP */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar vestidos, conjuntos, blusas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f2e8e5]/70 border border-[#eaddd7] rounded-full py-2 pl-10 pr-4 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#b76e79] focus:bg-white transition"
              />
              <Search className="absolute left-3.5 top-2.5 text-stone-400" size={16} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-stone-400 hover:text-stone-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* BOTONES DE ACCIÓN */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* ASESORA IA BEATRIZ */}
            <button
              onClick={onOpenAiStylist}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold bg-[#f2e8e5] text-[#7e424c] hover:bg-[#eaddd7] border border-[#d2bab0] transition shadow-sm"
              title="Abrir asesora de moda con IA"
            >
              <Sparkles size={14} className="text-[#b76e79]" />
              <span>Asesora de Estilo IA</span>
            </button>

            {/* WHATSAPP DIRECTO */}
            <a
              href="https://wa.me/573229067026?text=Hola%20Ángeles!%20🌸%20Vi%20su%20tienda%20online%20y%20me%20gustaría%20más%20información%20sobre%20sus%20prendas."
              target="_blank"
              rel="noreferrer"
              className="p-2.5 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-full border border-emerald-200 transition"
              title="Chat directo de WhatsApp"
            >
              <MessageCircle size={18} />
            </a>

            {/* BOTÓN CARRITO DE COMPRAS */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2.5 bg-[#b76e79] hover:bg-[#9e5661] text-white px-3.5 sm:px-4 py-2.5 rounded-full font-medium text-xs sm:text-sm shadow-md hover:shadow-lg transition active:scale-95"
            >
              <div className="relative">
                <ShoppingBag size={18} />
                {totalItemsEnCarrito > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c49746] text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#faf7f2]">
                    {totalItemsEnCarrito}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-semibold">
                {totalItemsEnCarrito > 0 ? formatCOP(totalPrecioCOP) : 'Bolsa'}
              </span>
            </button>
          </div>
        </div>

        {/* BUSCADOR MÓVIL */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar vestidos, enterizos, blusas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f2e8e5]/70 border border-[#eaddd7] rounded-full py-2 pl-9 pr-4 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
            />
            <Search className="absolute left-3 top-2.5 text-stone-400" size={14} />
          </div>
        </div>

        {/* MENU MÓVIL EXPANDIBLE */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#eaddd7] bg-[#faf7f2] px-4 py-4 space-y-3">
            <p className="text-xs uppercase tracking-wider text-stone-500 font-bold">Categorías:</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button
                onClick={() => { setActiveCategory('todos'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Todas las Prendas
              </button>
              <button
                onClick={() => { setActiveCategory('vestidos'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Vestidos Exclusivos
              </button>
              <button
                onClick={() => { setActiveCategory('conjuntos'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Conjuntos & Sets
              </button>
              <button
                onClick={() => { setActiveCategory('enterizos'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Enterizos Elegantes
              </button>
              <button
                onClick={() => { setActiveCategory('blusas'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Blusas & Tops
              </button>
              <button
                onClick={() => { setActiveCategory('casual'); setMobileMenuOpen(false); }}
                className="text-left px-3 py-2 rounded-lg bg-white border border-stone-200"
              >
                Línea Casual
              </button>
            </div>

            <div className="pt-2 border-t border-stone-200">
              <button
                onClick={() => { onOpenAiStylist(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#f2e8e5] text-[#7e424c] font-semibold text-xs border border-[#d2bab0]"
              >
                <Sparkles size={14} className="text-[#b76e79]" />
                <span>Consultar Asesora de Estilo IA</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
