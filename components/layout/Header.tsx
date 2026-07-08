import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-50 bg-black text-white">
      <div className="mx-auto flex min-h-[82px] max-w-7xl items-center justify-between gap-4 px-5 py-3 md:h-[92px] md:px-8 md:py-0">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/logo-icon.png"
            alt="Entrena En Casa"
            width={58}
            height={58}
            priority
            className="h-12 w-12 shrink-0 object-contain md:h-14 md:w-14"
          />

          <div className="min-w-0 leading-none">
            <p className="text-xl font-black uppercase italic tracking-tight md:text-2xl">
              Entrena
            </p>
            <p className="text-xl font-black uppercase italic tracking-tight text-orange-500 md:text-2xl">
              En Casa
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-9 text-sm font-black uppercase tracking-wide lg:flex">
          <a href="#inicio" className="border-b-2 border-orange-600 pb-2">
            Inicio
          </a>
          <a href="#como-funciona" className="transition hover:text-orange-500">
            Entrenamientos
          </a>
          <a href="#objetivos" className="transition hover:text-orange-500">
            Planes
          </a>
          <a href="#nutricion" className="transition hover:text-orange-500">
            Nutrición
          </a>
          <a href="#testimonios" className="transition hover:text-orange-500">
            Blog
          </a>
          <a href="#entrenador" className="transition hover:text-orange-500">
            Sobre nosotros
          </a>
        </nav>

        <Link
          href="/configurar-plan"
          className="shrink-0 rounded-sm bg-orange-600 px-4 py-3 text-xs font-black uppercase leading-tight tracking-wide text-white transition hover:bg-orange-500 sm:px-5 sm:text-sm md:px-8 md:py-4"
        >
          Iniciar sesión
        </Link>
      </div>
    </header>
  );
}