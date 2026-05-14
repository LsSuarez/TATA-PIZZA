import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import { useCart } from "@/lib/cart";

const CAT_EMOJIS: Record<string, string> = {
  pizza: "🍕",
  bebida: "🥤",
  lasaña: "🍝",
  lasagna: "🍝",
  snack: "🥨",
  complemento: "🧀",
  entrada: "🥗",
  postre: "🍰",
};

function getCatEmoji(category?: string | null): string {
  return CAT_EMOJIS[category?.toLowerCase() ?? ""] ?? "🍽";
}

export default function CartPage() {
  const [, setLocation] = useLocation();
  const { items, total, updateQty, removeItem, clear } = useCart();
  const [removing, setRemoving] = useState<string | null>(null);

  const handleRemove = (menuItemId: number, size: string | null) => {
    const key = `${menuItemId}-${size}`;
    setRemoving(key);
    setTimeout(() => {
      removeItem(menuItemId, size);
      setRemoving(null);
    }, 300);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6">
            🛒
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Tu carrito está vacío</h2>
          <p className="text-gray-500 mb-8">Agrega tus pizzas favoritas desde el menú</p>
          <Link href="/menu">
            <Button className="bg-primary text-white rounded-2xl px-8 py-3 font-bold text-base">
              🍕 Ver el Menú
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const deliveryFee = total >= 8000 ? 0 : 500;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900">Tu Carrito</h1>
              <p className="text-xs text-gray-500">{items.length} {items.length === 1 ? "producto" : "productos"}</p>
            </div>
          </div>
          <button
            onClick={() => { if (confirm("¿Vaciar carrito?")) clear(); }}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Vaciar
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-[1fr_320px] gap-6 items-start">
          {/* Items list */}
          <div className="space-y-3">
            {items.map((item) => {
              const key = `${item.menuItemId}-${item.size}`;
              const isRemoving = removing === key;
              const emoji = getCatEmoji(item.category);
              return (
                <div
                  key={key}
                  className={`bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm transition-all duration-300 ${
                    isRemoving ? "opacity-0 scale-95" : "opacity-100"
                  }`}
                >
                  {/* Icon */}
                  <div className="text-3xl bg-gray-50 rounded-xl w-14 h-14 flex items-center justify-center shrink-0 border border-gray-100">
                    {emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      {item.sizeLabel && item.sizeLabel !== "Única" && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                          {item.sizeLabel}
                        </span>
                      )}
                      <span className="text-xs text-gray-400">
                        S/.{(item.unitPrice / 100).toFixed(0)} c/u
                      </span>
                    </div>
                  </div>

                  {/* Qty controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => updateQty(item.menuItemId, item.size, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-gray-400 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-7 text-center font-black text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.menuItemId, item.size, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Price + delete */}
                  <div className="text-right shrink-0 w-20">
                    <div className="font-black text-primary text-lg">
                      S/.{((item.unitPrice * item.quantity) / 100).toFixed(0)}
                    </div>
                    <button
                      onClick={() => handleRemove(item.menuItemId, item.size)}
                      className="text-gray-300 hover:text-red-500 transition-colors mt-1 p-1 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            <Link href="/menu">
              <button className="w-full py-3 rounded-2xl border-2 border-dashed border-gray-300 text-gray-500 hover:border-primary hover:text-primary font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-primary/5 mt-2">
                <Plus className="w-4 h-4" /> Agregar más productos
              </button>
            </Link>
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-20">
            <h2 className="font-black text-gray-900 text-base mb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Resumen del Pedido
            </h2>

            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={`${item.menuItemId}-${item.size}`} className="flex justify-between text-sm">
                  <span className="text-gray-500 truncate max-w-[160px]">
                    {item.quantity}× {item.name}
                    {item.sizeLabel && item.sizeLabel !== "Única" ? ` (${item.sizeLabel})` : ""}
                  </span>
                  <span className="font-semibold text-gray-900 shrink-0 ml-2">
                    S/.{((item.unitPrice * item.quantity) / 100).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">S/.{(total / 100).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Delivery estimado</span>
                {deliveryFee === 0 ? (
                  <span className="text-green-600 font-bold">¡Gratis! 🎉</span>
                ) : (
                  <span className="font-semibold">S/.{(deliveryFee / 100).toFixed(0)}</span>
                )}
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-gray-400 bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-2">
                  💡 Agrega S/.{((8000 - total) / 100).toFixed(0)} más para delivery gratis
                </p>
              )}
            </div>

            <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
              <span className="font-black text-gray-900 text-lg">Total</span>
              <span className="font-black text-primary text-2xl">
                S/.{((total + deliveryFee) / 100).toFixed(0)}
              </span>
            </div>

            <Button
              onClick={() => setLocation("/checkout")}
              className="w-full mt-5 bg-primary hover:bg-primary/90 text-white rounded-2xl py-6 text-base font-black flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all hover:scale-[1.02]"
            >
              Ir al pago
              <ArrowRight className="w-5 h-5" />
            </Button>

            <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
              🔒 Pago seguro — Yape, efectivo o transferencia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
