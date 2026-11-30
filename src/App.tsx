import React, { useState, useEffect, useMemo } from 'react';
import { Prenda, ItemCarrito } from './types';
import { PRENDAS_ANGELES } from './data/prendas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { AiStylistModal } from './components/AiStylistModal';
import { Footer } from './components/Footer';
import { ShoppingBag, MessageCircle, Sparkles } from 'lucide-react';

const LOCAL_STORAGE_CART_KEY = 'angeles_cart_items_v1';

export const App: React.FC = () => {
  const [itemsCarrito, setItemsCarrito] = useState<ItemCarrito[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error al cargar carrito de localStorage:', e);
    }
    return [];
  });

  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'popular' | 'menor_precio' | 'mayor_precio'>('popular');
  const [quickViewPrenda, setQuickViewPrenda] = useState<Prenda | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAiStylistOpen, setIsAiStylistOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persistir carrito
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(itemsCarrito));
    } catch (e) {
      console.warn('Error al guardar carrito en localStorage:', e);
    }
  }, [itemsCarrito]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Manejadores de Carrito
  const handleAddToCart = (prenda: Prenda, talla: string, color: string) => {
    setItemsCarrito((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.prendaId === prenda.id && i.talla === talla && i.color === color
      );

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].cantidad += 1;
        return copy;
      } else {
        return [
          ...prev,
          {
            prendaId: prenda.id,
            nombre: prenda.nombre,
            precioCOP: prenda.precioCOP,
            talla,
            color,
            imagen: prenda.imagenes[0],
            cantidad: 1,
          },
        ];
      }
    });

    showToast(`¡${prenda.nombre} (${talla} / ${color}) agregada a tu bolsa!`);
  };

  const handleUpdateCantidad = (prendaId: string, talla: string, color: string, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
      handleRemoveItem(prendaId, talla, color);
      return;
    }
    setItemsCarrito((prev) =>
      prev.map((i) =>
        i.prendaId === prendaId && i.talla === talla && i.color === color
          ? { ...i, cantidad: nuevaCantidad }
          : i
      )
    );
  };

  const handleRemoveItem = (prendaId: string, talla: string, color: string) => {
    setItemsCarrito((prev) =>
      prev.filter(
        (i) => !(i.prendaId === prendaId && i.talla === talla && i.color === color)
      )
    );
  };

  const handleClearCart = () => {
    setItemsCarrito([]);
  };

  // Filtrado y ordenamiento de prendas
  const prendasFiltradas = useMemo(() => {
    return PRENDAS_ANGELES.filter((p) => {
      const coincideCategoria =
        activeCategory === 'todos' || p.categoria === activeCategory;
      const coincideBusqueda =
        !searchQuery.trim() ||
        p.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.categoriaLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tela.toLowerCase().includes(searchQuery.toLowerCase());
      return coincideCategoria && coincideBusqueda;
    }).sort((a, b) => {
      if (sortBy === 'menor_precio') return a.precioCOP - b.precioCOP;
      if (sortBy === 'mayor_precio') return b.precioCOP - a.precioCOP;
      return b.calificacion - a.calificacion;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const totalItemsEnCarrito = itemsCarrito.reduce((acc, i) => acc + i.cantidad, 0);
  const totalPrecioCOP = itemsCarrito.reduce((acc, i) => acc + i.precioCOP * i.cantidad, 0);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1a1819]">
      {/* TOAST FLOTANTE */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 animate-bounce">
          <div className="bg-[#1c1917] text-white text-xs px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-stone-700">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <Navbar
        totalItemsEnCarrito={totalItemsEnCarrito}
        totalPrecioCOP={totalPrecioCOP}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAiStylist={() => setIsAiStylistOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* HERO SECTION */}
      <Hero
        onExploreClick={scrollToCatalog}
        onOpenAiStylist={() => setIsAiStylistOpen(true)}
      />

      {/* CATÁLOGO DE VENTAS INTERACTIVO */}
      <main className="flex-grow">
        <CatalogSection
          prendas={prendasFiltradas}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewPrenda(p)}
        />

        {/* BANNER PROMOCIONAL TALLER ÁNGELES */}
        <section className="py-16 bg-[#f2e8e5] border-y border-[#eaddd7] my-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#7e424c]">
              Taller de Confección & Diseño Propio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              ¿Deseas una prenda ajustada a tus medidas exactas?
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
              En <strong>Ángeles</strong> confeccionamos sobre pedido y adaptamos largos de falda, copas de busto y cinturas para que tu prenda quede impecable. Escríbenos directamente a WhatsApp y te asesoramos paso a paso.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/573229067026?text=Hola%20Ángeles!%20🌸%20Deseo%20conocer%20el%20servicio%20de%20confección%20y%20ajuste%20a%20la%20medida."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition"
              >
                <MessageCircle size={16} />
                <span>Hablar con Taller por WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* MODAL VISTA RÁPIDA */}
      <QuickViewModal
        prenda={quickViewPrenda}
        onClose={() => setQuickViewPrenda(null)}
        onAddToCart={handleAddToCart}
      />

      {/* DRAWER CARRITO DE COMPRAS CON WHATSAPP CHECKOUT */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={itemsCarrito}
        onUpdateCantidad={handleUpdateCantidad}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* MODAL ASESORA DE MODA IA BEATRIZ */}
      <AiStylistModal
        isOpen={isAiStylistOpen}
        onClose={() => setIsAiStylistOpen(false)}
        prendas={PRENDAS_ANGELES}
        onSelectPrenda={(p) => setQuickViewPrenda(p)}
      />

      {/* BOTÓN FLOTANTE MÓVIL DEL CARRITO */}
      {totalItemsEnCarrito > 0 && !isCartOpen && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-[#b76e79] hover:bg-[#9e5661] text-white px-5 py-3 rounded-full shadow-2xl font-bold text-xs uppercase tracking-wider transition-all transform hover:scale-105"
          >
            <ShoppingBag size={18} />
            <span>Ver Bolsa ({totalItemsEnCarrito})</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
