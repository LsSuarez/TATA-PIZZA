export default function Slide06Arquitectura() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute inset-0 opacity-8" style={{ background: "linear-gradient(180deg, #C62828 0%, transparent 30%, transparent 70%, #E8A838 100%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="mb-[3vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Diseno Tecnico
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
            Arquitectura — PizzaApp v2.0
          </h2>
        </div>

        <div className="flex flex-col gap-[1.8vh] flex-1">
          <div className="rounded-xl px-[3vw] py-[2vh]" style={{ background: "rgba(198,40,40,0.12)", border: "1px solid rgba(198,40,40,0.35)" }}>
            <div className="flex items-center gap-[1vw] mb-[1.5vh]">
              <div className="w-[2.5vw] h-[0.4vh]" style={{ background: "#C62828" }} />
              <span className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#C62828" }}>
                Frontend — TypeScript + Tailwind CSS + Shadcn/UI
              </span>
            </div>
            <div className="flex gap-[2vw]">
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(198,40,40,0.15)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Portal Cliente</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Registro / Login</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(198,40,40,0.15)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Menu + Carrito</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Catalogo filtros</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(198,40,40,0.15)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Panel Pizzero</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Kanban ordenes</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(198,40,40,0.15)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Panel Motorizado</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Gestión entregas</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(198,40,40,0.15)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Chatbot IA</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Web embebido</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex flex-col items-center gap-[0.3vh]">
              <div className="w-[0.15vw] h-[1.5vh]" style={{ background: "#888" }} />
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>HTTPS — Atoms Cloud SDK</span>
              <div className="w-[0.15vw] h-[1.5vh]" style={{ background: "#888" }} />
            </div>
          </div>

          <div className="rounded-xl px-[3vw] py-[2vh]" style={{ background: "rgba(232,168,56,0.10)", border: "1px solid rgba(232,168,56,0.35)" }}>
            <div className="flex items-center gap-[1vw] mb-[1.5vh]">
              <div className="w-[2.5vw] h-[0.4vh]" style={{ background: "#E8A838" }} />
              <span className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
                Backend — Atoms Cloud (100% sin costo)
              </span>
            </div>
            <div className="flex gap-[2vw]">
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(232,168,56,0.12)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Auth</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>JWT + Roles</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(232,168,56,0.12)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Database</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Usuarios, Menus, Ordenes</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(232,168,56,0.12)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Edge Functions</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Chatbot IA + notifs</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(232,168,56,0.12)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>File Storage</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Imgs + comprobantes</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex flex-col items-center gap-[0.3vh]">
              <div className="w-[0.15vw] h-[1.5vh]" style={{ background: "#888" }} />
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Edge Function — deepseek-v3.2 / Polling 30s</span>
              <div className="w-[0.15vw] h-[1.5vh]" style={{ background: "#888" }} />
            </div>
          </div>

          <div className="rounded-xl px-[3vw] py-[2vh]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div className="flex items-center gap-[1vw] mb-[1.5vh]">
              <div className="w-[2.5vw] h-[0.4vh]" style={{ background: "#888" }} />
              <span className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#888" }}>
                Pagos — Sin pasarela de pago externa (gratis)
              </span>
            </div>
            <div className="flex gap-[2vw]">
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Yape / Plin</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>QR + comprobante</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Transferencia</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Banco + CCI</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Contra Entrega</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Efectivo al recibir</p>
              </div>
              <div className="flex-1 rounded-lg px-[1.5vw] py-[1.2vh] text-center" style={{ background: "rgba(255,255,255,0.05)" }}>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Email</p>
                <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Via Edge Functions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
