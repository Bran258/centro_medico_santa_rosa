'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { name: 'INICIO', href: '/' },
    { name: 'ESPECIALIDADES', href: '#especialidades' },
    { name: 'NOSOTROS', href: '#por-que-elegirnos' },
    { name: 'SERVICIOS', href: '/servicios' },
    { name: 'BLOG', href: '#blog' },
    { name: 'SEDES', href: '#sedes' },
  ];

  const handleClick = (href: string) => {
    // HOME
    if (href === '/') {
      router.push('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // ANCLAS
    if (href.startsWith('#')) {
      const id = href.replace('#', '');

      if (pathname !== '/') {
        router.push(`/${href}`);
        return;
      }

      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        window.history.replaceState(null, '', href);
      }

      return;
    }

    // RUTAS NORMALES
    router.push(href);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-[99999] bg-white/90 backdrop-blur-md border-b border-white/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="border border-[#AF8FFC]/40 rounded-2xl px-6 py-3 flex items-center justify-between">

          {/* LOGO */}
          <button
            onClick={() => handleClick('/')}
            className="text-xl font-bold text-slate-800 cursor-pointer"
          >
            Centro Médico Santa Rosa
          </button>

          {/* LINKS */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((item) => (
              <button
                key={item.name}
                onClick={() => handleClick(item.href)}
                className="text-xs font-semibold text-slate-500 hover:text-[#AF8FFC] transition-colors tracking-widest cursor-pointer"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* CTA */}
          <button className="bg-gradient-to-r from-orange-600 to-orange-400 text-white px-6 py-2.5 rounded-xl text-sm shadow-md hover:opacity-90 transition cursor-pointer">
            Agendar Cita
          </button>

        </div>
      </div>
    </nav>
  );
}