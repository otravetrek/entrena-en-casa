import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0b0b0c] text-white"
    >
      {/* Puntos laterales sutiles como el mockup */}
      <div className="absolute left-0 top-0 hidden h-full w-52 bg-[radial-gradient(circle,rgba(255,255,255,0.08)_2px,transparent_3px)] [background-size:18px_18px] opacity-25 lg:block" />

      <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-0 px-8 py-14 lg:grid-cols-[0.48fr_0.52fr]">
        {/* Texto */}
        <div className="relative z-20 flex min-h-[560px] flex-col justify-center">
          <h1 className="max-w-[620px] text-[48px] font-black uppercase italic leading-[0.98] tracking-tight md:text-[62px] xl:text-[70px]">
            Tu entrenador
            <br />
            personal,
            <br />
            <span className="text-orange-500">estés donde estés</span>
          </h1>

          <p className="mt-7 max-w-xl text-[18px] leading-8 text-neutral-200">
            Programas personalizados, rutinas efectivas y seguimiento para que
            logres tus objetivos desde la comodidad de tu hogar.
          </p>

          <Link
            href="/configurar-plan"
            className="mt-8 inline-flex w-fit items-center gap-3 rounded-sm bg-orange-600 px-9 py-4 text-base font-black uppercase tracking-wide text-white transition hover:bg-orange-500"
          >
            Comienza ahora <span className="text-2xl leading-none">›</span>
          </Link>

          <div className="mt-9 grid max-w-2xl gap-5 text-sm text-neutral-300 sm:grid-cols-3">
            <div className="flex items-center gap-3 border-r border-white/15 pr-4">
              <span className="text-2xl text-orange-500">⏱</span>
              <p>Entrena cuando quieras</p>
            </div>

            <div className="flex items-center gap-3 border-r border-white/15 pr-4">
              <span className="text-2xl text-orange-500">⌂</span>
              <p>Desde la comodidad de tu hogar</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl text-orange-500">▰</span>
              <p>Resultados comprobados</p>
            </div>
          </div>
        </div>

        {/* Imagen en columna real, no absoluta respecto a viewport */}
        <div className="relative hidden h-[610px] w-full overflow-visible lg:block">
          <div className="absolute inset-0 bg-[#0b0b0c]" />

          <Image
            src="/images/athletes.png"
            alt="Entrenadores personales"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-contain object-center"
          />

          {/* Funde solo el borde izquierdo del PNG, sin tapar la figura */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0b0b0c] to-transparent" />
        </div>
      </div>
    </section>
  );
}