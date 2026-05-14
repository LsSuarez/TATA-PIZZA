export default function Slide03SprintPlanning() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute left-0 top-0 w-[0.5vw] h-full" style={{ background: "#C62828" }} />
      <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ background: "radial-gradient(circle at 10% 90%, #C62828 0%, transparent 60%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[6vh]">
        <div className="mb-[4vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Planificacion del Sprint
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4.5vw", color: "#F5F5F5" }}>
            Sprint Planning — Sprint 1
          </h2>
        </div>

        <div className="flex gap-[3vw] flex-1">
          <div className="flex flex-col gap-[2vh] w-[55%]">
            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[1.5vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>Duracion y Velocidad</p>
              <div className="flex gap-[3vw]">
                <div>
                  <p className="font-display font-black" style={{ fontSize: "4vw", color: "#F5F5F5" }}>2</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>semanas</p>
                </div>
                <div>
                  <p className="font-display font-black" style={{ fontSize: "4vw", color: "#C62828" }}>21</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>story points</p>
                </div>
                <div>
                  <p className="font-display font-black" style={{ fontSize: "4vw", color: "#E8A838" }}>5</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>historias de usuario</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[1.5vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>Metodo de Priorizacion — MoSCoW</p>
              <div className="flex gap-[1.5vw]">
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center" style={{ background: "#C62828" }}>
                    <span className="font-display font-black text-white" style={{ fontSize: "1.1vw" }}>P0</span>
                  </div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Must Have — Sprint 1</span>
                </div>
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center" style={{ background: "#E8A838" }}>
                    <span className="font-display font-black" style={{ fontSize: "1.1vw", color: "#0E0E0E" }}>P1</span>
                  </div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Should Have — Sprint 5</span>
                </div>
              </div>
              <p className="font-body mt-[1.5vh]" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.45)" }}>
                Sprint 1 cubre todo el nucleo P0: Auth + Catalogo + Carrito
              </p>
            </div>

            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[1.5vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>Stack Tecnologico</p>
              <div className="flex gap-[1.5vw]">
                <div className="flex-1 rounded-lg py-[1vh] px-[1vw] text-center" style={{ background: "rgba(198,40,40,0.15)", border: "1px solid rgba(198,40,40,0.3)" }}>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#C62828" }}>TypeScript</p>
                  <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Tailwind + Shadcn</p>
                </div>
                <div className="flex-1 rounded-lg py-[1vh] px-[1vw] text-center" style={{ background: "rgba(232,168,56,0.15)", border: "1px solid rgba(232,168,56,0.3)" }}>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#E8A838" }}>Atoms Cloud</p>
                  <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Auth + DB + Edge Fn</p>
                </div>
                <div className="flex-1 rounded-lg py-[1vh] px-[1vw] text-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>100% Gratis</p>
                  <p className="font-body" style={{ fontSize: "1.1vw", color: "#888" }}>Sin costos externos</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[2vh] flex-1">
            <div className="rounded-xl p-[2.5vw] flex-1" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>Ceremonias Scrum</p>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                  <span className="font-body" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Sprint Planning</span>
                  <span className="font-body ml-auto" style={{ fontSize: "1.3vw", color: "#888" }}>1 sesion</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                  <span className="font-body" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Daily Standup</span>
                  <span className="font-body ml-auto" style={{ fontSize: "1.3vw", color: "#888" }}>5 dailys</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                  <span className="font-body" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Sprint Review</span>
                  <span className="font-body ml-auto" style={{ fontSize: "1.3vw", color: "#888" }}>Hoy — Jueves</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-body" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Sprint Retrospective</span>
                  <span className="font-body ml-auto" style={{ fontSize: "1.3vw", color: "#888" }}>Pendiente</span>
                </div>
              </div>
              <div className="mt-[2vh] pt-[2vh]" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.55)" }}>
                  Dailys: Lunes a Viernes — 10:00 PM Lima
                </p>
                <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.55)" }}>
                  Modalidad: Virtual — Camara encendida
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
