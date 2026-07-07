import Image from "next/image";

export function TrainerSection() {
  return (
    <section id="entrenador" className="bg-[#f5f5f5] px-6 py-14 text-black">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-center">
          <h2 className="text-center text-3xl font-black uppercase italic leading-none tracking-tight md:text-4xl">
            Tu entrenador personal
          </h2>
          <span className="mt-3 h-1 w-28 bg-orange-600" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[320px_1fr_360px]">
          <div className="flex justify-center">
            <div className="overflow-hidden rounded-full border-2 border-neutral-400 bg-white shadow-sm">
              <Image
                src="/images/diego-ramirez.png"
                alt="Diego Ramírez entrenador personal"
                width={280}
                height={280}
                className="h-[280px] w-[280px] object-cover"
              />
            </div>
          </div>

          <div>
            <h3 className="text-4xl font-black uppercase leading-none tracking-tight">
              Diego Ramírez
            </h3>

            <p className="mt-3 text-xl font-black uppercase text-orange-600">
              Entrenador certificado
            </p>

            <ul className="mt-6 space-y-3 text-lg leading-7 text-neutral-800">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-xl font-black text-orange-600">
                  ✓
                </span>
                <span>Más de 8 años de experiencia</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 text-xl font-black text-orange-600">
                  ✓
                </span>
                <span>
                  Especialista en entrenamiento funcional
                  <br className="hidden sm:block" /> y musculación
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 text-xl font-black text-orange-600">
                  ✓
                </span>
                <span>Miles de alumnos transformados</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 text-xl font-black text-orange-600">
                  ✓
                </span>
                <span>Enfoque 100% personalizado</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-neutral-100 px-8 py-8 shadow-sm">
            <div className="text-6xl font-black leading-none text-orange-600">
              “
            </div>

            <p className="-mt-3 text-2xl italic leading-10 text-neutral-800">
              Mi misión es ayudarte a construir la mejor versión de ti mismo con
              disciplina, constancia y el plan adecuado para ti.
            </p>

            <div className="mt-8 text-right text-5xl italic text-neutral-700">
              Diego
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}