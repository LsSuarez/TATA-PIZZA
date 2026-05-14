export default function Slide09TGP() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute inset-0 opacity-8" style={{ background: "linear-gradient(45deg, rgba(198,40,40,0.08) 0%, transparent 50%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="mb-[3vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Evaluacion Academica
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
            Entregables TGP — Sprint 1
          </h2>
        </div>

        <div className="flex gap-[3vw] flex-1">
          <div className="flex flex-col gap-[1.5vh] flex-1">
            <p className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
              Proceso TGP — Entregables
            </p>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "#10B981" }}>
                <span className="font-display font-black text-white" style={{ fontSize: "1vw" }}>✓</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Kickoff del Proyecto</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Presentacion inicial, alcance y objetivos definidos</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "#10B981" }}>
                <span className="font-display font-black text-white" style={{ fontSize: "1vw" }}>✓</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Documento Funcional</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>HU-01 a HU-08 documentadas con criterios de aceptacion</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "#10B981" }}>
                <span className="font-display font-black text-white" style={{ fontSize: "1vw" }}>✓</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Informe Tecnico</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Arquitectura 3-Tier, OpenAPI spec, stack tecnologico</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "#10B981" }}>
                <span className="font-display font-black text-white" style={{ fontSize: "1vw" }}>✓</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Repositorio GitHub — 100%</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>github.com/LsSuarez/TattaPizzaV2 — 446 archivos</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(232,168,56,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(232,168,56,0.2)", border: "1px solid #E8A838" }}>
                <span className="font-display font-black" style={{ fontSize: "1vw", color: "#E8A838" }}>!</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Testing</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Pruebas unitarias e integracion — pendiente Sprint 2</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[1.5vh] flex-1">
            <p className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
              Analisis / UML / Diagramas
            </p>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(16,185,129,0.3)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "#10B981" }}>
                <span className="font-display font-black text-white" style={{ fontSize: "1vw" }}>✓</span>
              </div>
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Diagrama de Contexto C4</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Actores, pilares, externos, coexistencia — draw.io XML</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.2)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full shrink-0" style={{ background: "#333", border: "1px solid #555" }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Diagrama de Caso de Uso</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Actores: Cliente, Dueno, Pizzero, Repartidor — Sprint 2</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.2)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full shrink-0" style={{ background: "#333", border: "1px solid #555" }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Diagrama de Secuencia</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Flujo: Cliente → WhatsApp → n8n → API — Sprint 2</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.2)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full shrink-0" style={{ background: "#333", border: "1px solid #555" }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>D. Colaboracion — D. Clases</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Modelos OOP del dominio — Sprint 2</p>
              </div>
            </div>

            <div className="flex items-center gap-[1.5vw] rounded-xl px-[2vw] py-[1.5vh]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.2)" }}>
              <div className="w-[1.5vw] h-[1.5vw] rounded-full shrink-0" style={{ background: "#333", border: "1px solid #555" }} />
              <div>
                <p className="font-display font-bold" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.6)" }}>Diagrama Entidad-Relacion (ER)</p>
                <p className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Tablas: orders, menu_items, customers, addresses — Sprint 2</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
