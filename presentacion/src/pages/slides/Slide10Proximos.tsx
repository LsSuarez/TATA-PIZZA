export default function Slide10Proximos() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0A0A0A" }}>
      <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] opacity-5 rounded-full" style={{ background: "#C62828", transform: "translate(20%, 20%)" }} />
      <div className="absolute top-0 left-0 w-full h-[0.5vh]" style={{ background: "linear-gradient(90deg, #C62828, #E8A838)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="mb-[3vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Continuidad del Proyecto
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
            Daily Standup y Sprint 2
          </h2>
        </div>

        <div className="flex gap-[3vw] flex-1">
          <div className="flex flex-col gap-[2vh]" style={{ width: "35%" }}>
            <div className="rounded-2xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.3)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#C62828" }}>
                Daily Standup
              </p>
              <div className="space-y-[1.5vh]">
                <div>
                  <p className="font-display font-black" style={{ fontSize: "3.5vw", color: "#F5F5F5" }}>10:00 PM</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>Hora Peru (Lima)</p>
                </div>
                <div className="pt-[1vh]" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Lunes a Viernes</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Modalidad: Virtual</p>
                  <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Camara: Encendida</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-[2.5vw] flex-1" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[1.5vh]" style={{ fontSize: "1.3vw", color: "#888" }}>
                Herramientas del Equipo
              </p>
              <div className="space-y-[1.2vh]">
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Trello — Backlog y tareas</span>
                </div>
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>GitHub — Control de versiones</span>
                </div>
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>draw.io — Diagramas UML</span>
                </div>
                <div className="flex items-center gap-[0.8vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Atoms Cloud — Backend gratis</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
              Backlog Sprint 2 — Pagos y Automatizacion (18 pts)
            </p>
            <div className="space-y-[1.5vh]">
              <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.2)" }}>
                <div className="px-[1vw] py-[0.4vh] rounded shrink-0" style={{ background: "rgba(198,40,40,0.15)" }}>
                  <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#C62828" }}>5 pts</span>
                </div>
                <div>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>HU-07 — Pago con Yape / Plin QR</p>
                  <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>QR con monto exacto + comprobante + verificacion admin</p>
                </div>
              </div>

              <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="px-[1vw] py-[0.4vh] rounded shrink-0" style={{ background: "rgba(232,168,56,0.10)" }}>
                  <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#E8A838" }}>5 pts</span>
                </div>
                <div>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>HU-08 — Transferencia y Contra Entrega</p>
                  <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Datos bancarios + subida de comprobante + pago en efectivo</p>
                </div>
              </div>

              <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="px-[1vw] py-[0.4vh] rounded shrink-0" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#888" }}>8 pts</span>
                </div>
                <div>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>HU-09 — Procesamiento Automatico (Edge Functions)</p>
                  <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Atoms Cloud procesa ordenes, notifica cocina y cliente por correo</p>
                </div>
              </div>

              <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="px-[1vw] py-[0.4vh] rounded shrink-0" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#888" }}>TGP</span>
                </div>
                <div>
                  <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Diagramas UML — Obligatorio</p>
                  <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Caso Uso, Secuencia, Colaboracion, Clases, ER — draw.io</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
