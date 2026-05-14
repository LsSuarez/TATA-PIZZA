export default function Slide08Estandares() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute right-0 top-0 bottom-0 w-[0.5vw]" style={{ background: "linear-gradient(180deg, #C62828, #E8A838)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="mb-[3vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Convenios del Equipo
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
            Estandares de Desarrollo
          </h2>
        </div>

        <div className="flex gap-[3vw] flex-1">
          <div className="flex flex-col gap-[2vh] flex-1">
            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.25)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#C62828" }}>
                Nomenclatura de Variables
              </p>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(198,40,40,0.12)", fontSize: "1.4vw", color: "#E8A838" }}>camelCase</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Variables y funciones</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(198,40,40,0.12)", fontSize: "1.4vw", color: "#E8A838" }}>orderTotal</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Ejemplo correcto</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(198,40,40,0.12)", fontSize: "1.4vw", color: "#E8A838" }}>UPPER_SNAKE</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Constantes globales</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(198,40,40,0.12)", fontSize: "1.4vw", color: "#E8A838" }}>PascalCase</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Componentes y tipos</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(232,168,56,0.25)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
                Nomenclatura de Metodos
              </p>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(232,168,56,0.10)", fontSize: "1.4vw", color: "#E8A838" }}>getOrders()</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Verbo + Sustantivo</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(232,168,56,0.10)", fontSize: "1.4vw", color: "#E8A838" }}>login()</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Autenticacion</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="px-[1vw] py-[0.5vh] rounded font-mono" style={{ background: "rgba(232,168,56,0.10)", fontSize: "1.4vw", color: "#E8A838" }}>logout()</div>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Cierre de sesion</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[2vh] flex-1">
            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#888" }}>
                Ambientes de Desarrollo
              </p>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#E8A838" }} />
                  <span className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Local</span>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>— Desarrollo y pruebas individuales</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#10B981" }} />
                  <span className="font-display font-semibold" style={{ fontSize: "1.5vw", color: "#F5F5F5" }}>Produccion</span>
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "#888" }}>— Replit / Render desplegado</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[2vh]" style={{ fontSize: "1.3vw", color: "#888" }}>
                Control de Versiones
              </p>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#C62828" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Repositorio: github.com/LsSuarez/TattaPizzaV2</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#C62828" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Rama principal: main — commits atomicos</span>
                </div>
                <div className="flex items-center gap-[1vw]">
                  <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#C62828" }} />
                  <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(245,245,245,0.65)" }}>Mensajes: tipo(scope): descripcion en español</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-[2.5vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.1)" }}>
              <p className="font-body font-semibold uppercase tracking-wider mb-[1.5vh]" style={{ fontSize: "1.3vw", color: "#888" }}>
                Diagramas Requeridos (D.)
              </p>
              <div className="grid grid-cols-2 gap-[1vh]">
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#888" }} />
                  <span className="font-body" style={{ fontSize: "1.3vw", color: "rgba(245,245,245,0.55)" }}>D. Caso de Uso</span>
                </div>
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#888" }} />
                  <span className="font-body" style={{ fontSize: "1.3vw", color: "rgba(245,245,245,0.55)" }}>D. Secuencia</span>
                </div>
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#888" }} />
                  <span className="font-body" style={{ fontSize: "1.3vw", color: "rgba(245,245,245,0.55)" }}>D. Colaboracion</span>
                </div>
                <div className="flex items-center gap-[0.6vw]">
                  <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#888" }} />
                  <span className="font-body" style={{ fontSize: "1.3vw", color: "rgba(245,245,245,0.55)" }}>D. Clases</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
