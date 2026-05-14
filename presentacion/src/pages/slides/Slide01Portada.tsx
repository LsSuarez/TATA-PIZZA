const base = import.meta.env.BASE_URL;

export default function Slide01Portada() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <img
        src={`${base}hero.png`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(5,5,5,0.92) 0%, rgba(180,20,20,0.45) 60%, rgba(5,5,5,0.80) 100%)" }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between px-[8vw] py-[7vh]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[1vw]">
            <div className="w-[3vw] h-[0.4vh]" style={{ background: "#C62828" }} />
            <span className="font-body uppercase tracking-[0.3em]" style={{ fontSize: "1.4vw", color: "#E8A838" }}>
              Diseno e Implementacion de Sistemas — Sprint 1
            </span>
          </div>
          <span className="font-body" style={{ fontSize: "1.4vw", color: "rgba(255,255,255,0.45)" }}>
            Lima, Peru — Abril 2026
          </span>
        </div>

        <div>
          <div className="flex items-center gap-[1.5vw] mb-[2vh]">
            <div className="h-[0.5vh] w-[6vw]" style={{ background: "#C62828" }} />
            <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.4vw", color: "rgba(255,255,255,0.55)" }}>
              Sistema de Automatizacion de Pedidos para Pizzeria
            </span>
          </div>
          <h1 className="font-display font-black leading-none tracking-tighter" style={{ fontSize: "11vw", color: "#FFFFFF" }}>
            TATA
          </h1>
          <h1 className="font-display font-black leading-none tracking-tighter" style={{ fontSize: "11vw", color: "#C62828" }}>
            PIZZA
          </h1>
          <div className="flex items-center gap-[2vw] mt-[3vh]">
            <span className="font-display font-bold" style={{ fontSize: "2.5vw", color: "rgba(255,255,255,0.75)" }}>
              Presentacion Sprint 1
            </span>
            <div className="px-[1.5vw] py-[0.5vh] rounded-full" style={{ background: "#C62828" }}>
              <span className="font-body font-semibold" style={{ fontSize: "1.4vw", color: "#FFFFFF" }}>
                Entregable
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="font-body font-medium" style={{ fontSize: "1.6vw", color: "rgba(255,255,255,0.55)" }}>
              Equipo de Desarrollo — TGP
            </p>
            <p className="font-body" style={{ fontSize: "1.4vw", color: "rgba(255,255,255,0.35)" }}>
              Camara encendida — Exposicion virtual
            </p>
          </div>
          <div className="text-right">
            <p className="font-body font-semibold" style={{ fontSize: "1.8vw", color: "#E8A838" }}>
              v2.0 — Atoms Cloud Stack
            </p>
            <p className="font-body" style={{ fontSize: "1.3vw", color: "rgba(255,255,255,0.35)" }}>
              github.com/LsSuarez/TattaPizzaV2
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
