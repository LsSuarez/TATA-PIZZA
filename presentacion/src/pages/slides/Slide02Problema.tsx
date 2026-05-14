export default function Slide02Problema() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#0E0E0E" }}>
      <div className="absolute top-0 right-0 w-[40vw] h-full opacity-5" style={{ background: "radial-gradient(circle at 80% 50%, #C62828 0%, transparent 70%)" }} />

      <div className="relative z-10 h-full flex flex-col px-[8vw] py-[6vh]">
        <div className="mb-[4vh]">
          <span className="font-body uppercase tracking-widest" style={{ fontSize: "1.3vw", color: "#C62828" }}>
            Contexto del Proyecto
          </span>
          <h2 className="font-display font-black tracking-tight" style={{ fontSize: "4.5vw", color: "#F5F5F5" }}>
            El Problema y La Solucion
          </h2>
        </div>

        <div className="flex gap-[4vw] flex-1">
          <div className="flex-1 rounded-2xl p-[3vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(198,40,40,0.3)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[2vw] h-[0.4vh]" style={{ background: "#C62828" }} />
              <span className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#C62828" }}>
                El Problema
              </span>
            </div>
            <div className="mb-[3vh]">
              <span className="font-display font-black" style={{ fontSize: "5vw", color: "#C62828" }}>S/.1,000</span>
              <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.55)" }}>por mes en operadora telefonica</p>
            </div>
            <div className="space-y-[1.5vh]">
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#888" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Horario limitado — no hay atencion nocturna</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#888" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Pedidos perdidos por llamadas simultaneas</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#888" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Errores manuales en la toma de pedidos</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#888" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Sin trazabilidad del estado del pedido</p>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="font-display font-black" style={{ fontSize: "4vw", color: "#E8A838" }}>→</div>
          </div>

          <div className="flex-1 rounded-2xl p-[3vw]" style={{ background: "#1A1A1A", border: "1px solid rgba(232,168,56,0.3)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[2vw] h-[0.4vh]" style={{ background: "#E8A838" }} />
              <span className="font-body font-semibold uppercase tracking-wider" style={{ fontSize: "1.3vw", color: "#E8A838" }}>
                La Solucion Tata Pizza
              </span>
            </div>
            <div className="mb-[3vh]">
              <span className="font-display font-black" style={{ fontSize: "5vw", color: "#E8A838" }}>S/.35</span>
              <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.55)" }}>por mes con sistema IA completo</p>
            </div>
            <div className="space-y-[1.5vh]">
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#E8A838" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Bot WhatsApp con IA disponible 24/7</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#E8A838" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Portal web con carrito y pagos online</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#E8A838" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Pipeline de 5 etapas para cocina y delivery</p>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <div className="w-[0.4vw] h-[0.4vw] rounded-full mt-[0.8vh] shrink-0" style={{ background: "#E8A838" }} />
                <p className="font-body" style={{ fontSize: "1.5vw", color: "rgba(245,245,245,0.65)" }}>Cuadre de caja automatico diario</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-[3vh]">
          <div className="flex items-center gap-[2vw] px-[3vw] py-[1.5vh] rounded-full" style={{ background: "rgba(232,168,56,0.12)", border: "1px solid rgba(232,168,56,0.3)" }}>
            <span className="font-display font-black" style={{ fontSize: "3vw", color: "#E8A838" }}>97%</span>
            <span className="font-body" style={{ fontSize: "1.6vw", color: "rgba(245,245,245,0.65)" }}>reduccion de costo operativo mensual</span>
          </div>
        </div>
      </div>
    </div>
  );
}
