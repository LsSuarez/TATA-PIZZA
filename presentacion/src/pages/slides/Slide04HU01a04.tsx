export default function Slide04HU01a04() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute top-0 right-0 w-[30vw] h-[30vw] opacity-5 rounded-full" style={{ background: "#C62828", transform: "translate(30%, -30%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[5vh]">
        <div className="flex items-end justify-between mb-[3vh]">
          <div>
            <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
              Sprint 1 — Core Auth y Catalogo
            </span>
            <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4vw", color: "#F5F5F5" }}>
              HU-01 a HU-04
            </h2>
          </div>
          <div className="flex items-center gap-[0.8vw] px-[1.5vw] py-[0.8vh] rounded-full" style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)" }}>
            <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#10B981" }} />
            <span className="font-body font-semibold" style={{ fontSize: "1.4vw", color: "#10B981" }}>16 story points</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[2vw] flex-1">
          <div className="rounded-2xl p-[2.5vw] flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between mb-[1.5vh]">
              <span className="font-display font-black" style={{ fontSize: "3.5vw", color: "rgba(198,40,40,0.25)" }}>HU-01</span>
              <div className="px-[1vw] py-[0.4vh] rounded-full" style={{ background: "rgba(198,40,40,0.15)", border: "1px solid rgba(198,40,40,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#C62828" }}>5 pts — P0</span>
              </div>
            </div>
            <h3 className="font-display font-bold mb-[1vh]" style={{ fontSize: "1.7vw", color: "#F5F5F5" }}>Registro con Validacion de Correo</h3>
            <p className="font-body mb-[1.5vh]" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.55)" }}>
              Como cliente nuevo quiero registrarme con mis datos y validar mi correo para tener una cuenta segura y hacer seguimiento de mis ordenes
            </p>
            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-[0.6vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.3vw", color: "#10B981" }}>COMPLETADO</span>
              </div>
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Atoms Cloud Auth</span>
            </div>
          </div>

          <div className="rounded-2xl p-[2.5vw] flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between mb-[1.5vh]">
              <span className="font-display font-black" style={{ fontSize: "3.5vw", color: "rgba(198,40,40,0.25)" }}>HU-02</span>
              <div className="px-[1vw] py-[0.4vh] rounded-full" style={{ background: "rgba(232,168,56,0.15)", border: "1px solid rgba(232,168,56,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#E8A838" }}>3 pts — P0</span>
              </div>
            </div>
            <h3 className="font-display font-bold mb-[1vh]" style={{ fontSize: "1.7vw", color: "#F5F5F5" }}>Inicio de Sesion Seguro</h3>
            <p className="font-body mb-[1.5vh]" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.55)" }}>
              Como usuario registrado quiero iniciar sesion con correo y contrasena para acceder a mi cuenta y realizar nuevas ordenes con seguridad
            </p>
            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-[0.6vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.3vw", color: "#10B981" }}>COMPLETADO</span>
              </div>
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>JWT + Bloqueo 5 intentos</span>
            </div>
          </div>

          <div className="rounded-2xl p-[2.5vw] flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between mb-[1.5vh]">
              <span className="font-display font-black" style={{ fontSize: "3.5vw", color: "rgba(198,40,40,0.25)" }}>HU-03</span>
              <div className="px-[1vw] py-[0.4vh] rounded-full" style={{ background: "rgba(232,168,56,0.15)", border: "1px solid rgba(232,168,56,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#E8A838" }}>3 pts — P0</span>
              </div>
            </div>
            <h3 className="font-display font-bold mb-[1vh]" style={{ fontSize: "1.7vw", color: "#F5F5F5" }}>Recuperacion de Contrasena</h3>
            <p className="font-body mb-[1.5vh]" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.55)" }}>
              Como usuario que olvido su contrasena quiero restablecerla por correo para recuperar el acceso sin crear una cuenta nueva
            </p>
            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-[0.6vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.3vw", color: "#10B981" }}>COMPLETADO</span>
              </div>
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Enlace expira 1 hora</span>
            </div>
          </div>

          <div className="rounded-2xl p-[2.5vw] flex flex-col" style={{ background: "#1A1A1A", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between mb-[1.5vh]">
              <span className="font-display font-black" style={{ fontSize: "3.5vw", color: "rgba(198,40,40,0.25)" }}>HU-04</span>
              <div className="px-[1vw] py-[0.4vh] rounded-full" style={{ background: "rgba(198,40,40,0.15)", border: "1px solid rgba(198,40,40,0.4)" }}>
                <span className="font-body font-bold" style={{ fontSize: "1.2vw", color: "#C62828" }}>5 pts — P0</span>
              </div>
            </div>
            <h3 className="font-display font-bold mb-[1vh]" style={{ fontSize: "1.7vw", color: "#F5F5F5" }}>Navegacion del Menu de Pizzas</h3>
            <p className="font-body mb-[1.5vh]" style={{ fontSize: "1.35vw", color: "rgba(245,245,245,0.55)" }}>
              Como cliente quiero explorar el menu con imagenes, precios, categorias y opciones de personalizacion para elegir de forma informada
            </p>
            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-[0.6vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full" style={{ background: "#10B981" }} />
                <span className="font-body" style={{ fontSize: "1.3vw", color: "#10B981" }}>COMPLETADO</span>
              </div>
              <span className="font-body" style={{ fontSize: "1.2vw", color: "#888" }}>Filtros + Detalle + Talla</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
