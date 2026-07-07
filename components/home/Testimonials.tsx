const testimonials = [
  {
    name: "María G.",
    result: "-8 kg en 2 meses",
    text: "Los entrenamientos son increíbles y se adaptan perfecto a mi tiempo y equipo. He visto resultados reales en pocas semanas.",
    avatar: "maria",
  },
  {
    name: "Juan P.",
    result: "+5 kg de músculo",
    text: "Me encantan las rutinas y el seguimiento personalizado. Diego siempre está pendiente y te motiva a dar más.",
    avatar: "juan",
  },
  {
    name: "Carla M.",
    result: "Más energía y bienestar",
    text: "Entrenar en casa nunca fue tan fácil y efectivo. La mejor decisión que he tomado.",
    avatar: "carla",
  },
];

function Avatar({ type }: { type: string }) {
  const configs = {
    maria: {
      shirt: "bg-orange-500",
      skin: "bg-[#f1c7a3]",
      hair: "bg-[#1f1f1f]",
      accent: "bg-[#f6e6d7]",
    },
    juan: {
      shirt: "bg-[#203a59]",
      skin: "bg-[#d9a679]",
      hair: "bg-[#141414]",
      accent: "bg-[#f2e3d5]",
    },
    carla: {
      shirt: "bg-[#f97316]",
      skin: "bg-[#f0c8a8]",
      hair: "bg-[#2a1d18]",
      accent: "bg-[#f9e9dc]",
    },
  } as const;

  const c = configs[type as keyof typeof configs];

  return (
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-white/20 bg-white">
      <div className={`absolute inset-0 ${c.accent}`} />

      <div className={`absolute bottom-0 left-1/2 h-7 w-12 -translate-x-1/2 rounded-t-[999px] ${c.shirt}`} />

      <div className={`absolute bottom-4 left-1/2 h-7 w-7 -translate-x-1/2 rounded-full ${c.skin}`} />

      <div className={`absolute top-2 left-1/2 h-6 w-8 -translate-x-1/2 rounded-t-full rounded-b-[10px] ${c.hair}`} />

      <div className={`absolute top-3 left-1/2 h-5 w-6 -translate-x-1/2 rounded-full ${c.skin}`} />

      <div className="absolute top-[22px] left-[20px] h-[2px] w-[3px] rounded-full bg-black" />
      <div className="absolute top-[22px] right-[20px] h-[2px] w-[3px] rounded-full bg-black" />
      <div className="absolute top-[27px] left-1/2 h-[2px] w-[10px] -translate-x-1/2 rounded-full bg-[#9a4f35]" />
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-[#090909] px-6 py-14 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-center gap-4">
          <span className="h-1 w-10 skew-x-[-25deg] bg-orange-600" />

          <h2 className="text-center text-3xl font-black uppercase italic tracking-tight md:text-4xl">
            Lo que dicen nuestros alumnos
          </h2>

          <span className="h-1 w-10 skew-x-[-25deg] bg-orange-600" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-xl border border-white/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            >
              <div className="mb-4 text-2xl tracking-widest text-orange-500">
                ★★★★★
              </div>

              <p className="min-h-[108px] text-base italic leading-8 text-neutral-300">
                “{item.text}”
              </p>

              <div className="mt-6 flex items-center gap-4">
                <Avatar type={item.avatar} />

                <div>
                  <p className="text-2xl font-black leading-none text-white">
                    {item.name}
                  </p>
                  <p className="mt-1 text-lg font-black text-orange-500">
                    {item.result}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}