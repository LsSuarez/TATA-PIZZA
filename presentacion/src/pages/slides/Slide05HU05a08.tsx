export default function Slide05HU05a08() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] opacity-5 rounded-full" style={{ background: "#E8A838", transform: "translate(-30%, 30%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="flex items-end justify-between mb-[3vh]">
          <div>
            <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
              Sprint 1 — Completado + Sprint 2 Preview
            </span>
            <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
              HU-06 y Proximas Historias
            </h2>
          </div>
          <div className="flex items-center gap-[0.8vw] px-[1.5vw] py-[0.8vh] rounded-full" style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)" }}>
            <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#10B981" }} />
            <span className="font-body font-semibold" style={{ fontSize: "1.4vw", color: "#10B981" }}>21 pts Sprint 1 — 100%</span>
          </div>
        </div>

        <div className="flex gap-[2.5vw] flex-1">
          <div className="flex-1 rounded-2xl p-[3vw] flex flex-col" style={{ background: "#1A1A1A", border: "2px solid rgba(16,185,129,0.35)" }}>
            <div className="flex items-center gap-[1vw] mb-[1vh]">
              <div className="px-[1.5vw] py-[0.5vh] rounded-full" style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#10B981" }}>SPRINT 1 — COMPLETADO</span>
              </div>
            </div>
            <div className="flex items-start justify-between mb-[2vh]">
              <span className="font-display font-black" style={{ fontSize: "5vw", color: "rgba(198,40,40,0.2)" }}>HU-06</span>
              <div className="px-[1vw] py-[0.4vh] rounded-full" style={{ background: "rgba(198,40,40,0.15)", border: "1px solid rgba(198,40,40,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#C62828" }}>5 pts — P0</span>
              </div>
            </div>
            <h3 className="font-display font-bold mb-[1.5vh]" style={{ fontSize: "2.2vw", color: "#F5F5F5" }}>Gestion del Carrito de Compras</h3>
            <p className="font-body mb-[2vh]" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.55)" }}>
              Como cliente que arma su pedido quiero agregar, modificar y eliminar productos de mi carrito para tener control total antes de pagar
            </p>
            <div className="space-y-[1vh]">
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.65)" }}>Lista detallada con subtotales en tiempo real</span>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.65)" }}>Incrementar / decrementar cantidades con recalculo</span>
              </div>
              <div className="flex items-center gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.65)" }}>Eliminar con confirmacion — total actualizado</span>
              </div>
            </div>
            <div className="mt-auto pt-[2vh]" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="font-body" style={{ fontSize: "1.3vw", color: "#888" }}>Atoms Cloud DB — sincronizacion instantanea</span>
            </div>
          </div>

          <div className="flex flex-col gap-[2vh]" style={{ width: "38%" }}>
            <p className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.2vw", color: "#888" }}>
              Sprint 2 — Pagos y Automatizacion
            </p>
            <div className="rounded-xl p-[2vw] flex flex-col gap-[0.8vh]" style={{ background: "#151515", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center justify-between">
                <span className="font-display font-black" style={{ fontSize: "2.5vw", color: "rgba(232,168,56,0.3)" }}>HU-07</span>
                <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>5 pts — P0</span>
              </div>
              <p className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Pago con Yape / Plin QR</p>
              <p className="font-body" style={{ fontSize: "1.2vw", color: "#555" }}>QR con monto exacto + comprobante</p>
            </div>
            <div className="rounded-xl p-[2vw] flex flex-col gap-[0.8vh]" style={{ background: "#151515", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center justify-between">
                <span className="font-display font-black" style={{ fontSize: "2.5vw", color: "rgba(232,168,56,0.3)" }}>HU-08</span>
                <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>5 pts — P0</span>
              </div>
              <p className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Transferencia y Contra Entrega</p>
              <p className="font-body" style={{ fontSize: "1.2vw", color: "#555" }}>Datos bancarios + subida de comprobante</p>
            </div>
            <div className="rounded-xl p-[2vw] flex flex-col gap-[0.8vh]" style={{ background: "#151515", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div className="flex items-center justify-between">
                <span className="font-display font-black" style={{ fontSize: "2.5vw", color: "rgba(232,168,56,0.3)" }}>HU-09</span>
                <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>8 pts — P0</span>
              </div>
              <p className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Procesamiento con Edge Functions</p>
              <p className="font-body" style={{ fontSize: "1.2vw", color: "#555" }}>Ordenes automaticas — Atoms Cloud</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
