import React from 'react';
import { Sparkles, MessageCircle, Heart, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1c1917] text-white pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          
          {/* MARCA */}
          <div className="space-y-4">
            <span className="font-serif text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              ÁNGELES
            </span>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Boutique de diseño y confección propia de ropa femenina. Diseños variados, acabados limpios y moldería que celebra la belleza de la mujer colombiana.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/573229067026?text=Hola%20Ángeles!%20🌸"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition"
                title="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-pink-700 hover:bg-pink-600 text-white flex items-center justify-center transition"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-blue-700 hover:bg-blue-600 text-white flex items-center justify-center transition"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* LÍNEAS DE COLECCIÓN */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#c49746] font-bold">
              Colecciones
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li><a href="#catalogo" className="hover:text-white transition">Vestidos de Taller Exclusivos</a></li>
              <li><a href="#catalogo" className="hover:text-white transition">Conjuntos Sastreados en Lino</a></li>
              <li><a href="#catalogo" className="hover:text-white transition">Enterizos & Palazzos de Gala</a></li>
              <li><a href="#catalogo" className="hover:text-white transition">Blusas Románticas & Tops</a></li>
              <li><a href="#catalogo" className="hover:text-white transition">Línea Casual Chic</a></li>
            </ul>
          </div>

          {/* ATENCIÓN AL CLIENTE & MEDIOS DE PAGO */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#c49746] font-bold">
              Atención Directa
            </h4>
            <div className="space-y-2 text-xs text-stone-300 font-light">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#b76e79]" />
                <span>+57 322 906 7026 (Pedidos WhatsApp)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#b76e79]" />
                <span>Taller & Showroom — Bogotá D.C., Colombia</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block mb-1.5">
                Medios de Pago Aceptados:
              </span>
              <div className="flex items-center gap-1.5 flex-wrap text-[11px] font-semibold text-stone-300">
                <span className="px-2 py-0.5 rounded bg-stone-800 border border-stone-700">📱 Nequi</span>
                <span className="px-2 py-0.5 rounded bg-stone-800 border border-stone-700">🔴 Daviplata</span>
                <span className="px-2 py-0.5 rounded bg-stone-800 border border-stone-700">🏦 Bancolombia</span>
                <span className="px-2 py-0.5 rounded bg-stone-800 border border-stone-700">💵 Contra Entrega</span>
              </div>
            </div>
          </div>

          {/* FEDERACIÓN & SELLOS */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#c49746] font-bold">
              Tecnología Neural
            </h4>
            <div className="p-3.5 rounded-2xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-200">
                <Sparkles size={14} className="text-[#b76e79]" />
                <span>Neural Site Certificado</span>
              </div>
              <p className="text-[11px] text-stone-400 font-light leading-snug">
                Plataforma autónoma de catálogo interactivo, cálculo de carrito en tiempo real y cierre directo de ventas por WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* COPY Y CRÉDITOS */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-light">
          <div>
            &copy; 2026 <strong>Ángeles — Diseño y Confección de Ropa</strong>. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Diseñado con</span>
            <Heart size={12} className="text-[#b76e79] fill-current" />
            <span>por</span>
            <a
              href="https://neural-nexus-inky.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="text-[#b76e79] hover:underline font-semibold"
            >
              Portal Neural Nexus
            </a>
            <span>| Neural Hive Federation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
