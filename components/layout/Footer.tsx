import Link from "next/link";

function LogoMark() {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-[72px] w-[72px] items-center justify-center rounded-sm bg-black">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14 30L32 16L50 30"
            stroke="#ff5a00"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 28V42H44V28"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 34H18"
            stroke="#ff5a00"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M46 34H54"
            stroke="#ff5a00"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M14 28V40"
            stroke="#ff5a00"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M50 28V40"
            stroke="#ff5a00"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="leading-none">
        <p className="text-[28px] font-black uppercase italic tracking-tight text-white">
          Entrena
        </p>
        <p className="text-[28px] font-black uppercase italic tracking-tight text-orange-500">
          En Casa
        </p>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21 12C21 8.5 20.6 7 20.2 6.2C19.9 5.6 19.4 5.1 18.8 4.8C18 4.4 16.5 4 12 4C7.5 4 6 4.4 5.2 4.8C4.6 5.1 4.1 5.6 3.8 6.2C3.4 7 3 8.5 3 12C3 15.5 3.4 17 3.8 17.8C4.1 18.4 4.6 18.9 5.2 19.2C6 19.6 7.5 20 12 20C16.5 20 18 19.6 18.8 19.2C19.4 18.9 19.9 18.4 20.2 17.8C20.6 17 21 15.5 21 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M10 9L15.5 12L10 15V9Z" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 8H16V4H13C10.8 4 9 5.8 9 8V10H6V14H9V20H13V14H16L17 10H13V8C13 7.4 13.4 7 14 7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 4C14.4 5.8 15.8 7.2 17.6 7.6V10.4C16.3 10.3 15.1 9.9 14 9.2V15.4C14 18.3 11.7 20.5 8.9 20.5C6.2 20.5 4 18.3 4 15.5C4 12.8 6.2 10.6 8.9 10.6C9.3 10.6 9.6 10.6 10 10.7V13.5C9.7 13.4 9.4 13.3 9 13.3C7.8 13.3 6.8 14.3 6.8 15.5C6.8 16.7 7.8 17.7 9 17.7C10.2 17.7 11.2 16.8 11.2 15.5V4H14Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  const navLinks = [
    "Entrenamientos",
    "Planes",
    "Nutrición",
    "Blog",
    "Sobre nosotros",
  ];

  const resourceLinks = [
    "Preguntas frecuentes",
    "Guías gratuitas",
    "Comunidad",
    "Contacto",
  ];

  const socialLinks = [
    { name: "Instagram", icon: <InstagramIcon />, href: "#" },
    { name: "YouTube", icon: <YoutubeIcon />, href: "#" },
    { name: "Facebook", icon: <FacebookIcon />, href: "#" },
    { name: "TikTok", icon: <TikTokIcon />, href: "#" },
  ];

  return (
    <footer className="bg-[#050505] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="border-t border-white/10 pt-12">
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr_1.1fr]">
            <div>
              <LogoMark />

              <p className="mt-6 max-w-xs text-lg leading-8 text-white/75">
                Tu entrenador personal, estés donde estés. Entrena. Evoluciona.
                Supérate.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold uppercase text-white">
                Navegación
              </h3>

              <ul className="mt-6 space-y-4">
                {navLinks.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-lg text-white/75 transition hover:text-orange-500"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold uppercase text-white">
                Recursos
              </h3>

              <ul className="mt-6 space-y-4">
                {resourceLinks.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-lg text-white/75 transition hover:text-orange-500"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold uppercase text-white">
                Síguenos
              </h3>

              <div className="mt-6 flex items-center gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="group flex h-12 w-12 items-center justify-center rounded-full border border-orange-500/80 bg-transparent text-white transition-all duration-200 hover:-translate-y-1 hover:bg-orange-500 hover:text-black hover:shadow-[0_0_18px_rgba(255,90,0,0.35)]"
                  >
                    <span className="transition-transform duration-200 group-hover:scale-110">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold uppercase text-white">
                Suscríbete
              </h3>

              <p className="mt-6 max-w-sm text-lg leading-8 text-white/75">
                Recibe consejos, rutinas y novedades directo en tu correo.
              </p>

              <form className="mt-6 flex overflow-hidden rounded-md">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="w-full bg-white px-5 py-4 text-base text-black outline-none placeholder:text-neutral-500"
                />

                <button
                  type="submit"
                  className="flex w-[72px] items-center justify-center bg-orange-600 text-white transition hover:bg-orange-500"
                  aria-label="Enviar"
                >
                  <ArrowIcon />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
            <p>© 2024 Entrena En Casa. Todos los derechos reservados.</p>

            <div className="flex flex-wrap gap-4 md:gap-6">
              <Link href="#" className="transition hover:text-orange-500">
                Términos y condiciones
              </Link>

              <span className="hidden md:inline">|</span>

              <Link href="#" className="transition hover:text-orange-500">
                Política de privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}