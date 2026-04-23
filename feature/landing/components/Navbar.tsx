'use client';

import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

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
    if (href === '/') {
      router.push('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href.startsWith('#')) {
      const id = href.replace('#', '');
      if (pathname !== '/') {
        router.push(`/${href}`);
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', href);
      }
      return;
    }

    router.push(href);
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-[99999] bg-white/80 backdrop-blur-xl border-b border-sky-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <button
          onClick={() => handleClick('/')}
          className="flex items-center gap-3 cursor-pointer text-left group"
        >
          {/* Asegúrate de guardar la imagen como logo.png en la carpeta public */}
          <img 
            src="/logo.png" 
            alt="Logo Santa Rosa" 
            className="w-12 h-12 object-contain group-hover:scale-105 transition-transform"
            onError={(e) => {
              // Fallback visual si la imagen no se ha guardado aún
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="flex flex-col">
            <span className="text-[15px] font-black text-[#0B2545] leading-none uppercase tracking-tight">
              Centro Médico
            </span>
            <span className="text-[15px] font-black text-[#FF6B00] leading-none uppercase tracking-tight mt-0.5">
              Santa Rosa
            </span>
          </div>
        </button>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <button
              key={item.name}
              onClick={() => handleClick(item.href)}
              className="text-xs font-bold text-[#0B2545]/70 hover:text-[#FF6B00] transition-colors tracking-widest cursor-pointer relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B00] transition-all group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* CTA */}
        <button className="bg-[#FF6B00] text-white px-6 py-2.5 rounded-lg font-bold uppercase tracking-wider text-xs shadow-lg shadow-orange-500/20 hover:bg-[#e66000] hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all cursor-pointer">
          Agendar Cita
        </button>

      </div>
    </motion.nav>
  );
}