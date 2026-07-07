import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-50 bg-black text-white">
      <div className="mx-auto flex h-[92px] max-w-7xl items-center justify-between px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-icon.png"
            alt="Entrena En Casa"
            width={58}
            height={58}
            priority
            className="h-14 w-14 object-contain"
          />

          <div className="leading-none">
            <p className="text-2xl font-black uppercase italic tracking-tight">
              Entrena
            </p>
            <p className="text-2xl font-black uppercase italic tracking-tight text-orange-500">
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
          className="rounded-sm bg-orange-600 px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-orange-500"
        >
          Iniciar sesión
        </Link>
      </div>
    </header>
  );
}