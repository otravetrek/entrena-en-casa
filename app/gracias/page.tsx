import Link from "next/link";

const objetivos = [
  "Ganar músculo",
  "Perder grasa",
  "Mejorar salud",
  "Mejorar rendimiento",
  "Reducir estrés",
];

const materiales = [
  "Sin material",
  "Mancuernas",
  "Bandas",
  "Silla",
  "Banco",
  "Barra",
];

const niveles = ["Principiante", "Intermedio", "Avanzado"];

export default function ConfigurarPlanPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative px-6 py-8 md:px-10">
        <div className="absolute left-0 top-0 hidden h-full w-72 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_2px,transparent_3px)] [background-size:18px_18px] opacity-20 lg:block" />

        <div className="relative mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-base font-black uppercase tracking-wide text-orange-500 transition hover:text-orange-400"
          >
            ← Volver al inicio
          </Link>

          <div className="mt-10">
            <p className="mb-4 text-center text-base font-black uppercase tracking-[0.48em] text-orange-500">
              Configura tu plan
            </p>

            <h1 className="mx-auto max-w-5xl text-center text-[46px] font-black uppercase italic leading-[0.95] tracking-tight text-white md:text-[64px] xl:text-[78px]">
              Tu plan de entrenamiento empieza aquí
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-neutral-300">
              Responde unas preguntas rápidas y prepararemos una propuesta de
              entrenamiento adaptada a tu objetivo, nivel y material disponible
              en casa.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5">
              <p className="text-4xl font-black text-orange-500">01</p>
              <p className="mt-2 text-sm font-black uppercase text-white">
                Elige objetivo
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5">
              <p className="text-4xl font-black text-orange-500">02</p>
              <p className="mt-2 text-sm font-black uppercase text-white">
                Indica material
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-6 py-5">
              <p className="text-4xl font-black text-orange-500">03</p>
              <p className="mt-2 text-sm font-black uppercase text-white">
                Recibe tu plan
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-[28px] bg-white p-6 text-black shadow-[0_24px_90px_rgba(0,0,0,0.45)] md:p-8">
            <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-black uppercase italic tracking-tight md:text-4xl">
                  Datos para tu plan
                </h2>

                <p className="mt-2 text-sm leading-6 text-neutral-600">
                  Completa el formulario y empieza con una rutina adaptada a ti.
                </p>
              </div>

              <p className="text-sm font-black uppercase text-orange-600">
                100% personalizado
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="mb-3 block text-sm font-black uppercase">
                  ¿Cuál es tu objetivo principal?
                </label>

                <div className="grid gap-3 md:grid-cols-5">
                  {objetivos.map((objetivo) => (
                    <label
                      key={objetivo}
                      className="flex h-12 cursor-pointer items-center gap-3 rounded-xl border border-neutral-300 bg-neutral-50 px-4 text-sm font-bold transition hover:border-orange-600 hover:bg-orange-50"
                    >
                      <input
                        type="radio"
                        name="objetivo"
                        value={objetivo}
                        className="h-4 w-4 accent-orange-600"
                      />
                      {objetivo}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-black uppercase">
                  Material disponible
                </label>

                <div className="grid gap-3 md:grid-cols-6">
                  {materiales.map((material) => (
                    <label
                      key={material}
                      className="flex h-12 cursor-pointer items-center gap-3 rounded-xl border border-neutral-300 bg-neutral-50 px-4 text-sm font-bold transition hover:border-orange-600 hover:bg-orange-50"
                    >
                      <input
                        type="checkbox"
                        name="material"
                        value={material}
                        className="h-4 w-4 accent-orange-600"
                      />
                      {material}
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <div>
                  <label className="mb-2 block text-sm font-black uppercase">
                    Nivel actual
                  </label>

                  <select
                    name="nivel"
                    className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm font-bold outline-none transition focus:border-orange-600"
                  >
                    <option value="">Selecciona tu nivel</option>
                    {niveles.map((nivel) => (
                      <option key={nivel} value={nivel}>
                        {nivel}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black uppercase">
                    Días por semana
                  </label>

                  <select
                    name="dias"
                    className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm font-bold outline-none transition focus:border-orange-600"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="2">2 días</option>
                    <option value="3">3 días</option>
                    <option value="4">4 días</option>
                    <option value="5">5 días</option>
                    <option value="6">6 días</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black uppercase">
                    Nombre
                  </label>

                  <input
                    type="text"
                    name="nombre"
                    placeholder="Tu nombre"
                    className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm font-bold outline-none transition placeholder:text-neutral-400 focus:border-orange-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black uppercase">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="tu@email.com"
                    className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm font-bold outline-none transition placeholder:text-neutral-400 focus:border-orange-600"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[1fr_280px]">
                <div>
                  <label className="mb-2 block text-sm font-black uppercase">
                    Cuéntanos algo más
                  </label>

                  <textarea
                    name="mensaje"
                    placeholder="Lesiones, horarios, experiencia previa, objetivo concreto..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-bold outline-none transition placeholder:text-neutral-400 focus:border-orange-600"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="flex h-14 w-full items-center justify-center rounded-xl bg-orange-600 px-6 text-sm font-black uppercase tracking-wide text-white transition hover:bg-orange-500"
                  >
                    Recibir mi plan →
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}