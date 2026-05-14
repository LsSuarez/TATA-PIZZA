import { useState } from "react";
import { Search, Plus, Star, Flame, ShoppingCart, Check } from "lucide-react";
import { useListMenuItems } from "@workspace/api-client-react";
import { type MenuItem } from "@workspace/api-client-react";
import Navbar from "@/components/navbar";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { Show } from "@clerk/react";

/* ─── Image maps ─── */
const PIZZA_IMAGES: Record<string, string> = {
  default:   "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  margarita: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
  pepperoni: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
  hawaiana:  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
  cuatro:    "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=80",
  especial:  "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=600&q=80",
  pollo:     "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80",
};

const CAT_IMAGES: Record<string, string> = {
  pizza:       PIZZA_IMAGES.default,
  bebida:      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
  postre:      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
  lasaña:      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&q=80",
  lasagna:     "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&q=80",
  snack:       "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=80",
  complemento: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=80",
  entrada:     "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=600&q=80",
};

function getItemImage(item: MenuItem): string {
  const cat = item.category?.toLowerCase() ?? "";
  if (cat === "pizza") {
    const name = item.name.toLowerCase();
    for (const [key, url] of Object.entries(PIZZA_IMAGES)) {
      if (key !== "default" && name.includes(key)) return url;
    }
    return PIZZA_IMAGES.default;
  }
  return CAT_IMAGES[cat] ?? "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80";
}

const CAT_ICONS: Record<string, string> = {
  pizza: "🍕", bebida: "🥤", postre: "🍰",
  lasaña: "🍝", lasagna: "🍝", snack: "🥨",
  complemento: "🧀", entrada: "🥗", all: "✨",
};

const CAT_ORDER: Record<string, number> = {
  pizza: 0, lasaña: 1, lasagna: 1, entrada: 2, snack: 3, complemento: 3, bebida: 4, postre: 5,
};

const SIZES = [
  { key: "small"  as const, label: "Personal", price: "priceSmall"  as const },
  { key: "medium" as const, label: "Mediana",  price: "priceMedium" as const },
  { key: "large"  as const, label: "Familiar", price: "priceLarge"  as const },
];

/* ─── Menu item card ─── */
function MenuCard({ item }: { item: MenuItem }) {
  const [selected, setSelected] = useState<"small" | "medium" | "large" | null>(null);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const { toast } = useToast();

  const sizes = SIZES.filter((s) => item[s.price] != null);
  const single = sizes.length === 1;

  const activeSize = selected ?? (single ? (sizes[0]?.key ?? null) : null);
  const activeSizeObj = SIZES.find((s) => s.key === activeSize);
  const price = activeSize && activeSizeObj
    ? (item[activeSizeObj.price] ?? 0)
    : (item.priceSmall ?? item.priceMedium ?? item.priceLarge ?? 0);

  const handleAdd = () => {
    const size = activeSize;
    if (!single && !size) {
      toast({ title: "Elige el tamaño primero", description: "Selecciona Personal, Mediana o Familiar" });
      return;
    }
    const sizeObj = SIZES.find((s) => s.key === size);
    addItem({
      menuItemId: item.id,
      name: item.name,
      category: item.category,
      size,
      sizeLabel: single ? "Única" : (sizeObj?.label ?? ""),
      quantity: 1,
      unitPrice: size && sizeObj ? (item[sizeObj.price] ?? 0) : price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    toast({ title: `¡${item.name} agregado! 🍕` });
  };

  const imgUrl = getItemImage(item);
  const cat = item.category?.toLowerCase() ?? "";
  const isPizza = cat === "pizza";
  const needsSize = !single && !activeSize;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "176px" }}>
        <img
          src={imgUrl}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Category + artesanal badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            {CAT_ICONS[cat] ?? "🍽"} {item.category}
          </span>
          {isPizza && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <Flame className="w-3 h-3" /> Artesanal
            </span>
          )}
        </div>

        {/* Price badge */}
        <div className="absolute bottom-3 right-3 text-right">
          <span className="bg-primary text-white font-black text-base px-3 py-1.5 rounded-xl shadow-lg block leading-tight">
            S/.{(price / 100).toFixed(0)}
          </span>
          {!single && !selected && (
            <span className="text-white/70 text-[10px] block mt-0.5">desde</span>
          )}
        </div>

        {/* Stars */}
        <div className="absolute bottom-3 left-3 flex items-center gap-0.5 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1">
          {[1,2,3,4,5].map((s) => (
            <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          ))}
          <span className="text-white text-xs ml-1 font-semibold">5.0</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="font-extrabold text-gray-900 text-base leading-snug">{item.name}</h3>
          {item.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
          )}
        </div>

        {/* Size buttons — always visible for multi-size */}
        {!single && (
          <div className="grid grid-cols-3 gap-1.5">
            {sizes.map((s) => {
              const isActive = selected === s.key;
              const sizePrice = item[s.price] ?? 0;
              return (
                <button
                  key={s.key}
                  onClick={() => setSelected(isActive ? null : s.key)}
                  className={`flex flex-col items-center py-2 rounded-xl border-2 transition-all ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-md"
                      : "border-gray-200 text-gray-600 hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  <span className="text-[11px] font-bold">{s.label}</span>
                  <span className={`text-sm font-black mt-0.5 ${isActive ? "text-white" : "text-primary"}`}>
                    S/.{(sizePrice / 100).toFixed(0)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Single price */}
        {single && (
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-primary">S/.{(price / 100).toFixed(0)}</span>
            <span className="text-xs text-gray-400">precio único</span>
          </div>
        )}

        {/* Add button */}
        <div className="mt-auto">
          <Show when="signed-in">
            <button
              onClick={handleAdd}
              disabled={added}
              className={`w-full py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${
                added
                  ? "bg-green-500 text-white cursor-default"
                  : needsSize
                  ? "bg-gray-100 text-gray-500 border-2 border-dashed border-gray-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  : "bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20"
              }`}
            >
              {added ? (
                <><Check className="w-4 h-4" /> ¡Agregado!</>
              ) : needsSize ? (
                <><ShoppingCart className="w-4 h-4" /> Elige tamaño</>
              ) : (
                <><Plus className="w-4 h-4" /> Agregar al carrito</>
              )}
            </button>
          </Show>
          <Show when="signed-out">
            <a
              href={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/sign-in`}
              className="w-full py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/20 transition-all"
            >
              <Plus className="w-4 h-4" /> Agregar al carrito
            </a>
          </Show>
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const { data: items, isLoading } = useListMenuItems({ available: true });

  const raw = items ?? [];

  const catOrderList = ["pizza", "lasaña", "lasagna", "snack", "entrada", "complemento", "bebida", "postre"];
  const categories = [
    "all",
    ...catOrderList.filter((c) => raw.some((i) => i.category?.toLowerCase() === c)),
    ...Array.from(new Set(
      raw.map((i) => i.category?.toLowerCase() ?? "otro")
        .filter((c) => !catOrderList.includes(c))
    )),
  ];

  const filtered = raw
    .filter((item) => {
      const q = search.toLowerCase();
      const matchQ =
        item.name.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false);
      const matchC = category === "all" || item.category?.toLowerCase() === category;
      return matchQ && matchC;
    })
    .sort((a, b) => {
      const oa = CAT_ORDER[a.category?.toLowerCase() ?? ""] ?? 99;
      const ob = CAT_ORDER[b.category?.toLowerCase() ?? ""] ?? 99;
      return oa - ob;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header banner */}
      <div className="relative bg-gray-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1400&q=80"
          alt="Menu"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight">
                🍕 Nuestro Menú
              </h1>
              <p className="text-gray-300 max-w-md text-base leading-relaxed">
                Pizzas artesanales, lasañas, snacks y bebidas — todo al momento con ingredientes frescos.
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                <span className="bg-yellow-400 text-gray-900 text-xs font-black px-3 py-1.5 rounded-full">🔥 Martes 3×1</span>
                <span className="bg-primary text-white text-xs font-black px-3 py-1.5 rounded-full">⭐ Jueves 5×2</span>
                <span className="bg-green-500 text-white text-xs font-black px-3 py-1.5 rounded-full">📦 Delivery gratis +S/.80</span>
              </div>
            </div>
            <div className="flex gap-8 text-center">
              <div>
                <div className="text-3xl font-black text-yellow-400">{raw.length}</div>
                <div className="text-xs text-gray-400 mt-1">Productos</div>
              </div>
              <div>
                <div className="text-3xl font-black text-green-400">30</div>
                <div className="text-xs text-gray-400 mt-1">Min entrega</div>
              </div>
              <div>
                <div className="text-3xl font-black text-blue-400">4.9</div>
                <div className="text-xs text-gray-400 mt-1">Calificación</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="relative mb-3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Buscar pizzas, lasañas, bebidas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-white transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {categories.map((cat) => {
              const icon = CAT_ICONS[cat] ?? "🍽";
              const label = cat === "all" ? "Todos" : cat.charAt(0).toUpperCase() + cat.slice(1);
              const count = cat === "all" ? raw.length : raw.filter((i) => i.category?.toLowerCase() === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    category === cat
                      ? "bg-primary text-white shadow-md shadow-primary/30 scale-105"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <span>{icon}</span>
                  {label}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-black ${
                    category === cat ? "bg-white/25" : "bg-gray-200 text-gray-500"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 h-96 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sin resultados</h3>
            <p className="text-gray-500 mb-6">Intenta con otro término o categoría</p>
            <button
              onClick={() => { setSearch(""); setCategory("all"); }}
              className="bg-primary text-white font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors"
            >
              Ver todo el menú
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600 text-sm font-medium">
                <span className="font-black text-gray-900">{filtered.length}</span> productos disponibles
                {category !== "all" && (
                  <span className="ml-2 text-primary font-bold">
                    · {category.charAt(0).toUpperCase() + category.slice(1)}
                  </span>
                )}
              </p>
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-xs text-gray-400 hover:text-gray-600 underline"
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="bg-gray-900 text-white py-16 mt-8">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">💬</div>
          <h3 className="text-2xl font-black mb-3">¿Pedido especial o personalizado?</h3>
          <p className="text-gray-400 mb-8 text-base">
            Escríbenos por WhatsApp — armamos tu pizza exactamente como la quieres.
          </p>
          <a
            href="https://wa.me/51999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-black px-10 py-4 rounded-2xl transition-all hover:scale-105 text-lg shadow-xl shadow-green-500/30"
          >
            Chatear por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
