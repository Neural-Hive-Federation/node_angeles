import React, { useState } from 'react';
import { ItemCarrito, ClientePedido } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Truck, Sparkles, CheckCircle2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: ItemCarrito[];
  onUpdateCantidad: (prendaId: string, talla: string, color: string, nuevaCantidad: number) => void;
  onRemoveItem: (prendaId: string, talla: string, color: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  items,
  onUpdateCantidad,
  onRemoveItem,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [cliente, setCliente] = useState<ClientePedido>({
    nombre: '',
    telefono: '',
    ciudad: '',
    direccion: '',
    metodoPago: 'nequi',
    notas: '',
  });

  const [step, setStep] = useState<'carrito' | 'datos'>('carrito');

  const formatCOP = (num: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const subtotalCOP = items.reduce((acc, item) => acc + item.precioCOP * item.cantidad, 0);
  const ENVIO_GRATIS_DESDE = 150000;
  const costoEnvioCOP = subtotalCOP >= ENVIO_GRATIS_DESDE || subtotalCOP === 0 ? 0 : 12000;
  const totalCOP = subtotalCOP + costoEnvioCOP;
  const faltaParaEnvioGratis = Math.max(0, ENVIO_GRATIS_DESDE - subtotalCOP);

  const handleCheckoutWhatsApp = () => {
    if (!cliente.nombre.trim() || !cliente.telefono.trim()) {
      alert('Por favor escribe al menos tu Nombre y Teléfono para coordinar la entrega con Ángeles.');
      return;
    }

    const itemsTexto = items
      .map(
        (i) =>
          `  • *${i.cantidad}x ${i.nombre}*\n    Talla: *${i.talla}* | Color: *${i.color}*\n    Precio: ${formatCOP(i.precioCOP * i.cantidad)}`
      )
      .join('\n\n');

    const mensaje = `🌸 *¡HOLA ÁNGELES! DESEO REALIZAR UN PEDIDO:*

🛍️ *PRENDAS SELECCIONADAS:*
${itemsTexto}

-----------------------------------
💰 *Subtotal:* ${formatCOP(subtotalCOP)}
🚚 *Envío:* ${costoEnvioCOP === 0 ? '¡GRATIS!' : formatCOP(costoEnvioCOP)}
✨ *TOTAL A PAGAR:* *${formatCOP(totalCOP)} COP*

👤 *DATOS DE ENTREGA:*
• *Nombre:* ${cliente.nombre}
• *Teléfono:* ${cliente.telefono}
• *Ciudad:* ${cliente.ciudad || 'Por coordinar'}
• *Dirección:* ${cliente.direccion || 'Por coordinar'}
• *Medio de Pago Preferido:* ${
      cliente.metodoPago === 'nequi'
        ? 'Nequi'
        : cliente.metodoPago === 'daviplata'
        ? 'Daviplata'
        : cliente.metodoPago === 'transferencia'
        ? 'Transferencia Bancolombia'
        : 'Contra Entrega'
    }
${cliente.notas ? `• *Notas:* ${cliente.notas}` : ''}

_Pedido generado desde la tienda online inteligente de Ángeles (Neural Site)_`;

    const encoded = encodeURIComponent(mensaje);
    // WhatsApp de Ángeles (usamos el número oficial de la federación o configurable)
    const url = `https://wa.me/573229067026?text=${encoded}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fade-in flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-left">
        {/* CABECERA */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-[#faf7f2]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-[#b76e79]" size={20} />
            <h2 className="font-serif text-lg font-bold text-stone-900">
              Tu Bolsa de Compras ({items.reduce((acc, i) => acc + i.cantidad, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* PROGRESS BAR ENVÍO GRATIS */}
        <div className="bg-[#f2e8e5] p-3 border-b border-[#eaddd7] text-xs">
          {faltaParaEnvioGratis === 0 ? (
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold justify-center">
              <CheckCircle2 size={15} />
              <span>¡Felicitaciones! Tienes ENVÍO GRATIS en este pedido 🎉</span>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex justify-between text-stone-600">
                <span>Agrega <strong>{formatCOP(faltaParaEnvioGratis)}</strong> para Envío Gratis</span>
                <span className="font-bold">{Math.round((subtotalCOP / ENVIO_GRATIS_DESDE) * 100)}%</span>
              </div>
              <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#b76e79] h-full transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, (subtotalCOP / ENVIO_GRATIS_DESDE) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* CONTENIDO SCROLLABLE */}
        <div className="flex-grow overflow-y-auto p-4 sm:p-5">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                <ShoppingBag size={28} />
              </div>
              <p className="font-serif text-lg font-bold text-stone-800">Tu bolsa está vacía</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explora los vestidos, blusas y conjuntos exclusivos de Ángeles y agrégalos a tu pedido.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#1c1917] text-white text-xs font-semibold"
              >
                Volver a la Tienda
              </button>
            </div>
          ) : step === 'carrito' ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.prendaId}-${item.talla}-${item.color}`}
                  className="flex gap-3 bg-[#faf7f2] p-3 rounded-2xl border border-stone-200"
                >
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-16 h-20 rounded-xl object-cover object-top flex-shrink-0"
                  />
                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-xs font-bold text-stone-900 leading-snug line-clamp-1">
                          {item.nombre}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.prendaId, item.talla, item.color)}
                          className="text-stone-400 hover:text-red-600 transition"
                          title="Eliminar prenda"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="text-[11px] text-stone-500 mt-0.5">
                        Talla: <span className="font-semibold text-stone-800">{item.talla}</span> | Color:{' '}
                        <span className="font-semibold text-stone-800">{item.color}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-stone-200/60">
                      <span className="text-xs font-bold text-stone-900">
                        {formatCOP(item.precioCOP * item.cantidad)}
                      </span>
                      <div className="flex items-center gap-1.5 bg-white border border-stone-300 rounded-lg px-2 py-0.5">
                        <button
                          onClick={() =>
                            onUpdateCantidad(item.prendaId, item.talla, item.color, item.cantidad - 1)
                          }
                          className="text-stone-600 hover:text-stone-900 p-0.5"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-xs font-bold px-1">{item.cantidad}</span>
                        <button
                          onClick={() =>
                            onUpdateCantidad(item.prendaId, item.talla, item.color, item.cantidad + 1)
                          }
                          className="text-stone-600 hover:text-stone-900 p-0.5"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  onClick={onClearCart}
                  className="text-[11px] text-stone-400 hover:text-red-600 underline"
                >
                  Vaciar bolsa
                </button>
              </div>
            </div>
          ) : (
            /* FORMULARIO DE DATOS */
            <div className="space-y-4 text-xs animate-fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="font-bold text-stone-800 uppercase tracking-wider text-[11px]">
                  Datos de Envío y Pago
                </span>
                <button
                  onClick={() => setStep('carrito')}
                  className="text-xs font-semibold text-[#b76e79] hover:underline"
                >
                  ← Ver prendas
                </button>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  placeholder="Ej: Carolina Gómez"
                  value={cliente.nombre}
                  onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                />
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Teléfono / WhatsApp *</label>
                <input
                  type="tel"
                  placeholder="Ej: 310 123 4567"
                  value={cliente.telefono}
                  onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Ciudad / Municipio</label>
                  <input
                    type="text"
                    placeholder="Ej: Bogotá D.C."
                    value={cliente.ciudad}
                    onChange={(e) => setCliente({ ...cliente, ciudad: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Dirección de Entrega</label>
                  <input
                    type="text"
                    placeholder="Calle, Carrera, Apto"
                    value={cliente.direccion}
                    onChange={(e) => setCliente({ ...cliente, direccion: e.target.value })}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b76e79]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Forma de Pago</label>
                <select
                  value={cliente.metodoPago}
                  onChange={(e) => setCliente({ ...cliente, metodoPago: e.target.value as any })}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl font-medium text-stone-800"
                >
                  <option value="nequi">📱 Nequi</option>
                  <option value="daviplata">🔴 Daviplata</option>
                  <option value="transferencia">🏦 Transferencia Bancolombia</option>
                  <option value="contraentrega">💵 Pago Contra Entrega (Ciudades Principales)</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Notas o Tallas Especiales</label>
                <textarea
                  rows={2}
                  placeholder="¿Algún ajuste especial en moldería o indicación de entrega?"
                  value={cliente.notas}
                  onChange={(e) => setCliente({ ...cliente, notas: e.target.value })}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl resize-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* FOOTER RESUMEN & BOTONES */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#faf7f2] space-y-3">
            <div className="space-y-1.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal Prendas:</span>
                <span className="font-semibold text-stone-800">{formatCOP(subtotalCOP)}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  <Truck size={13} />
                  <span>Envío Nacional:</span>
                </span>
                <span className="font-semibold text-stone-800">
                  {costoEnvioCOP === 0 ? <strong className="text-emerald-700">GRATIS</strong> : formatCOP(costoEnvioCOP)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-serif font-bold text-stone-900 pt-2 border-t border-stone-200">
                <span>Total a Pagar:</span>
                <span className="text-[#b76e79] text-base">{formatCOP(totalCOP)}</span>
              </div>
            </div>

            {step === 'carrito' ? (
              <button
                onClick={() => setStep('datos')}
                className="w-full py-3.5 rounded-full bg-[#1c1917] hover:bg-[#2d2829] text-white font-bold text-xs uppercase tracking-wider shadow-md transition"
              >
                Continuar con los Datos de Entrega →
              </button>
            ) : (
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                <span>Confirmar y Enviar Pedido a WhatsApp</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
