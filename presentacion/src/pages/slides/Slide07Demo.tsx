export default function Slide07Demo() {
  const base = import.meta.env.BASE_URL;

  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute top-0 left-0 w-full h-[0.5vh]" style={{ background: "linear-gradient(90deg, #C62828, #E8A838, #C62828)" }} />

      <div className="relative z-10 h-full flex flex-col px-[4vw] pt-[2vh] pb-[2vh]">
        <div className="flex items-center justify-between mb-[1.5vh]">
          <div>
            <span className="font-body uppercase tracking-widest" style={{ fontSize: "1vw", color: "#C62828" }}>
              Demostracion del Sistema — Sprint 1
            </span>
            <h2 className="font-display font-black tracking-tight leading-none" style={{ fontSize: "3vw", color: "#F5F5F5" }}>
              5 Modulos Funcionando
            </h2>
          </div>
          <div className="flex items-center gap-[0.6vw] px-[1.5vw] py-[0.6vh] rounded-full" style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.35)" }}>
            <div className="w-[0.6vw] h-[0.6vw] rounded-full" style={{ background: "#10B981", boxShadow: "0 0 6px #10B981" }} />
            <span className="font-body font-semibold" style={{ fontSize: "1.2vw", color: "#10B981" }}>Sistema operativo</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-[1vw]" style={{ height: "calc(100vh - 11vh)" }}>
          <div className="col-span-5 grid grid-rows-3 gap-[1vw]">
            <div className="row-span-2 relative rounded-xl overflow-hidden" style={{ border: "1px solid rgba(198,40,40,0.4)" }}>
              <img
                crossOrigin="anonymous"
                src={`${base}demo-home.jpg`}
                alt="Portal cliente — Home"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 px-[1vw] py-[0.8vh]" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.92) 0%, transparent 100%)" }}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold" style={{ fontSize: "1.4vw", color: "#F5F5F5" }}>Portal Cliente — Landing</span>
                  <div className="flex gap-[0.4vw]">
                    <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.4)" }}>HU-01</span>
                    <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.4)" }}>HU-02</span>
                    <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.4)" }}>HU-03</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="row-span-1 grid grid-cols-2 gap-[1vw]">
              <div className="relative rounded-xl overflow-hidden" style={{ border: "1px solid rgba(232,168,56,0.4)" }}>
                <img
                  crossOrigin="anonymous"
                  src={`${base}demo-register.jpg`}
                  alt="Registro de usuario"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 px-[0.8vw] py-[0.6vh]" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%)" }}>
                  <div className="flex items-center gap-[0.4vw]">
                    <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#10B981" }} />
                    <span className="font-body font-semibold" style={{ fontSize: "1vw", color: "#E8A838" }}>HU-01 · Registro</span>
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden" style={{ border: "1px solid rgba(232,168,56,0.4)" }}>
                <img
                  crossOrigin="anonymous"
                  src={`${base}demo-login.jpg`}
                  alt="Inicio de sesion"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 px-[0.8vw] py-[0.6vh]" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%)" }}>
                  <div className="flex items-center gap-[0.4vw]">
                    <div className="w-[0.4vw] h-[0.4vw] rounded-full" style={{ background: "#10B981" }} />
                    <span className="font-body font-semibold" style={{ fontSize: "1vw", color: "#E8A838" }}>HU-02 · Login JWT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-7 grid grid-rows-2 gap-[1vw]">
            <div className="relative rounded-xl overflow-hidden" style={{ border: "1px solid rgba(198,40,40,0.4)" }}>
              <img
                crossOrigin="anonymous"
                src={`${base}demo-menu.jpg`}
                alt="Menu de pizzas"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 px-[1vw] py-[0.8vh]" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.92) 0%, transparent 100%)" }}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold" style={{ fontSize: "1.4vw", color: "#F5F5F5" }}>Catalogo — 11 productos · Busqueda y Filtros</span>
                  <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.4)" }}>HU-04 · Menu</span>
                </div>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.12)" }}>
              <img
                crossOrigin="anonymous"
                src={`${base}demo-admin.jpg`}
                alt="Panel admin y carrito"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 px-[1vw] py-[0.8vh]" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.92) 0%, transparent 100%)" }}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold" style={{ fontSize: "1.4vw", color: "#F5F5F5" }}>Admin · Pipeline de Cocina · 7 clientes</span>
                  <div className="flex gap-[0.4vw]">
                    <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(16,185,129,0.2)", color: "#10B981", border: "1px solid rgba(16,185,129,0.4)" }}>HU-06 · Carrito</span>
                    <span className="px-[0.7vw] py-[0.2vh] rounded-full font-body font-semibold" style={{ fontSize: "0.9vw", background: "rgba(255,255,255,0.08)", color: "#aaa", border: "1px solid rgba(255,255,255,0.15)" }}>Pedidos reales</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
