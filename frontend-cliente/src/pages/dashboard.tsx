import { Link } from "wouter";
import {
  Package, MapPin, User, ShoppingCart, ChevronRight,
  Clock, TrendingUp, Star, Repeat2, Pizza, Gift, Phone,
  CheckCircle, Truck, ChefHat, Inbox
} from "lucide-react";
import { useUser } from "@clerk/react";
import Navbar from "@/components/navbar";
import { useGetMyOrders, useGetMyProfile, useGetMyAddresses } from "@workspace/api-client-react";
import { type OrderWithItems } from "@workspace/api-client-react";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  RECIBIDO:       { label: "Recibido",       color: "text-blue-700",   bg: "bg-blue-50 border-blue-200",   icon: <Inbox className="w-4 h-4" /> },
  EN_PREPARACION: { label: "En preparación", color: "text-orange-700", bg: "bg-orange-50 border-orange-200", icon: <ChefHat className="w-4 h-4" /> },
  LISTO:          { label: "Listo",          color: "text-green-700",  bg: "bg-green-50 border-green-200",  icon: <CheckCircle className="w-4 h-4" /> },
  EN_CAMINO:      { label: "En camino",      color: "text-purple-700", bg: "bg-purple-50 border-purple-200", icon: <Truck className="w-4 h-4" /> },
  ENTREGADO:      { label: "Entregado",      color: "text-gray-600",   bg: "bg-gray-50 border-gray-200",    icon: <CheckCircle className="w-4 h-4" /> },
};

function RecentOrderCard({ order }: { order: OrderWithItems }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const status = STATUS_CONFIG[order.status] ?? {
    label: order.status, color: "text-gray-600", bg: "bg-gray-50 border-gray-200", icon: <Package className="w-4 h-4" />,
  };
  const date = new Date(order.createdAt).toLocaleDateString("es-PE", {
    day: "numeric", month: "short", year: "numeric",
  });
  const active = !["ENTREGADO"].includes(order.status);

  const handleReorder = (e: React.MouseEvent) => {
    e.preventDefault();
    order.items.forEach((item) => {
      addItem({
        menuItemId: item.menuItemId ?? 0,
        name: item.name,
        category: "Pizza",
        size: (item.size as "small" | "medium" | "large") ?? null,
        sizeLabel: item.size ?? "Única",
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      });
    });
    toast({ title: "¡Pedido agregado al carrito!" });
  };

  return (
    <Link href={`/mis-pedidos/${order.id}`}>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-all cursor-pointer group">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-black text-gray-900 text-sm">Pedido #{order.id}</span>
              {active && (
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              )}
            </div>
            <p className="text-xs text-gray-400 mb-2">{date}</p>
            <p className="text-xs text-gray-600 truncate">
              {order.items.slice(0, 2).map((i) => `${i.quantity}× ${i.name}`).join(" · ")}
              {order.items.length > 2 && ` +${order.items.length - 2} más`}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${status.bg} ${status.color}`}>
              {status.icon}
              {status.label}
            </span>
            <span className="font-black text-primary text-sm">S/.{(order.total / 100).toFixed(0)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50">
          <button
            onClick={handleReorder}
            className="flex items-center gap-1.5 text-xs text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors font-semibold"
          >
            <Repeat2 className="w-3 h-3" />
            Volver a pedir
          </button>
          <span className="text-xs text-gray-400 ml-auto flex items-center gap-1 group-hover:text-primary transition-colors">
            Ver detalle <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const { user: clerkUser } = useUser();
  const { data: profile } = useGetMyProfile();
  const { data: orders, isLoading: ordersLoading } = useGetMyOrders({
    query: { queryKey: ["my-orders-dashboard"], refetchInterval: 30000 },
  });
  const { data: addresses } = useGetMyAddresses();
  const { items: cartItems, total: cartTotal, itemCount } = useCart();

  const displayName = profile?.name || clerkUser?.firstName || "Cliente";
  const email = clerkUser?.primaryEmailAddress?.emailAddress ?? "";
  const avatarUrl = clerkUser?.imageUrl;

  const recentOrders = orders?.slice(0, 3) ?? [];
  const activeOrders = orders?.filter((o) => !["ENTREGADO"].includes(o.status)) ?? [];
  const totalOrders = orders?.length ?? 0;
  const totalSpent = orders?.reduce((acc, o) => acc + o.total, 0) ?? 0;
  const defaultAddress = addresses?.find((a) => a.isDefault) ?? addresses?.[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* ─── Welcome header ─── */}
        <div className="bg-gradient-to-r from-primary to-red-700 rounded-3xl p-6 md:p-8 text-white mb-7 relative overflow-hidden shadow-xl shadow-primary/20">
          <div className="absolute right-6 top-4 text-8xl opacity-10 select-none pointer-events-none">🍕</div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black text-white overflow-hidden shrink-0 border-2 border-white/30">
              {avatarUrl ? (
                <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                (displayName[0] ?? "U").toUpperCase()
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-sm font-medium">Bienvenido de vuelta</p>
              <h1 className="text-2xl font-black truncate">{displayName}</h1>
              <p className="text-white/60 text-xs mt-0.5 truncate">{email}</p>
            </div>
            <Link href="/perfil">
              <button className="shrink-0 bg-white/15 hover:bg-white/25 text-white border border-white/30 text-sm font-bold px-4 py-2 rounded-xl transition-colors hidden sm:flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Mi perfil
              </button>
            </Link>
          </div>

          {/* Stats inside header */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl font-black">{totalOrders}</div>
              <div className="text-xs text-white/70 mt-0.5">Pedidos</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-2xl font-black">S/.{(totalSpent / 100).toFixed(0)}</div>
              <div className="text-xs text-white/70 mt-0.5">Total gastado</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black">{activeOrders.length}</div>
              <div className="text-xs text-white/70 mt-0.5">En curso</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_300px] gap-6">

          {/* ─── Main column ─── */}
          <div className="space-y-6">

            {/* Active orders alert */}
            {activeOrders.length > 0 && (
              <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                  <ChefHat className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-orange-800 text-sm">
                    {activeOrders.length === 1
                      ? "Tienes 1 pedido en proceso"
                      : `Tienes ${activeOrders.length} pedidos en proceso`}
                  </p>
                  <p className="text-xs text-orange-600">Haz clic para ver el estado en tiempo real</p>
                </div>
                <Link href={`/mis-pedidos/${activeOrders[0].id}`}>
                  <button className="shrink-0 bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-orange-600 transition-colors flex items-center gap-1">
                    Ver <ChevronRight className="w-3 h-3" />
                  </button>
                </Link>
              </div>
            )}

            {/* Recent orders */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
                  <Package className="w-5 h-5 text-primary" />
                  Pedidos Recientes
                </h2>
                <Link href="/mis-pedidos">
                  <button className="text-xs text-primary font-bold flex items-center gap-1 hover:underline">
                    Ver todos <ChevronRight className="w-3 h-3" />
                  </button>
                </Link>
              </div>

              {ordersLoading ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 h-28 animate-pulse" />
                  ))}
                </div>
              ) : recentOrders.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
                  <div className="text-4xl mb-3">🍕</div>
                  <h3 className="font-bold text-gray-800 mb-1">¡Haz tu primer pedido!</h3>
                  <p className="text-sm text-gray-500 mb-4">Tenemos las mejores pizzas de Lima para ti</p>
                  <Link href="/menu">
                    <button className="bg-primary text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-primary/90 transition-colors">
                      Ver el Menú
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <RecentOrderCard key={order.id} order={order} />
                  ))}
                </div>
              )}
            </div>

            {/* Quick actions */}
            <div>
              <h2 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Acciones Rápidas
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    href: "/menu",
                    icon: <Pizza className="w-6 h-6" />,
                    label: "Ver Menú",
                    desc: "Pizzas, lasañas y más",
                    color: "text-primary bg-primary/10",
                  },
                  {
                    href: "/mis-pedidos",
                    icon: <Package className="w-6 h-6" />,
                    label: "Mis Pedidos",
                    desc: `${totalOrders} pedidos realizados`,
                    color: "text-orange-600 bg-orange-50",
                  },
                  {
                    href: "/direcciones",
                    icon: <MapPin className="w-6 h-6" />,
                    label: "Mis Direcciones",
                    desc: `${addresses?.length ?? 0} guardadas`,
                    color: "text-blue-600 bg-blue-50",
                  },
                  {
                    href: "/perfil",
                    icon: <User className="w-6 h-6" />,
                    label: "Mi Perfil",
                    desc: "Actualizar datos",
                    color: "text-purple-600 bg-purple-50",
                  },
                ].map(({ href, icon, label, desc, color }) => (
                  <Link key={href} href={href}>
                    <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 hover:shadow-md transition-all cursor-pointer group">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                        {icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 text-sm group-hover:text-primary transition-colors">{label}</p>
                        <p className="text-xs text-gray-400 truncate">{desc}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ─── Sidebar ─── */}
          <div className="space-y-5">

            {/* Cart summary */}
            {itemCount > 0 && (
              <div className="bg-white rounded-2xl border-2 border-primary/20 p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-black text-gray-900 text-sm flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-primary" />
                    Tu Carrito
                  </h3>
                  <span className="bg-primary text-white text-xs font-black px-2 py-0.5 rounded-full">{itemCount}</span>
                </div>
                <div className="space-y-1 mb-4">
                  {cartItems.slice(0, 3).map((item) => (
                    <div key={`${item.menuItemId}-${item.size}`} className="flex justify-between text-xs text-gray-600">
                      <span className="truncate">{item.quantity}× {item.name}</span>
                      <span className="font-semibold shrink-0 ml-2">S/.{((item.unitPrice * item.quantity) / 100).toFixed(0)}</span>
                    </div>
                  ))}
                  {cartItems.length > 3 && (
                    <p className="text-xs text-gray-400">+{cartItems.length - 3} más</p>
                  )}
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 pt-3 mb-4">
                  <span className="text-sm font-black text-gray-900">Total</span>
                  <span className="text-lg font-black text-primary">S/.{(cartTotal / 100).toFixed(0)}</span>
                </div>
                <Link href="/checkout">
                  <button className="w-full bg-primary text-white font-black py-3 rounded-xl text-sm hover:bg-primary/90 transition-colors shadow-md shadow-primary/20">
                    Ir al pago →
                  </button>
                </Link>
                <Link href="/cart">
                  <button className="w-full text-gray-500 text-xs py-2 mt-1 hover:text-primary transition-colors">
                    Ver carrito completo
                  </button>
                </Link>
              </div>
            )}

            {/* Default address */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-black text-gray-900 text-sm mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Dirección de Entrega
              </h3>
              {defaultAddress ? (
                <div>
                  <p className="font-semibold text-sm text-gray-800">{defaultAddress.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{defaultAddress.address}</p>
                  {defaultAddress.district && (
                    <p className="text-xs text-gray-400">{defaultAddress.district}</p>
                  )}
                  <Link href="/direcciones">
                    <button className="mt-3 text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                      Cambiar dirección <ChevronRight className="w-3 h-3" />
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="text-center py-2">
                  <p className="text-xs text-gray-400 mb-3">No tienes direcciones guardadas</p>
                  <Link href="/direcciones">
                    <button className="text-xs bg-primary/10 text-primary font-bold px-4 py-2 rounded-xl hover:bg-primary/20 transition-colors">
                      + Agregar dirección
                    </button>
                  </Link>
                </div>
              )}
            </div>

            {/* Promotions mini */}
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-5 text-gray-900">
              <div className="text-2xl mb-2">🔥</div>
              <h3 className="font-black text-lg leading-tight">Martes 3×1</h3>
              <p className="text-xs font-semibold opacity-80 mt-1 mb-4">
                3 pizzas personales al precio de 1. ¡Solo los martes!
              </p>
              <Link href="/menu">
                <button className="w-full bg-gray-900 text-white font-bold text-xs py-2.5 rounded-xl hover:bg-gray-800 transition-colors">
                  Ordenar ahora
                </button>
              </Link>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-black text-gray-900 text-sm mb-3">¿Necesitas ayuda?</h3>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-green-700 font-semibold hover:bg-green-50 rounded-xl p-2 transition-colors"
              >
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-green-600" />
                </div>
                WhatsApp
              </a>
              <div className="flex items-center gap-3 text-sm text-yellow-700 font-semibold bg-yellow-50 rounded-xl p-2 mt-1">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-yellow-600" />
                </div>
                Atención 12:00 – 23:00
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
