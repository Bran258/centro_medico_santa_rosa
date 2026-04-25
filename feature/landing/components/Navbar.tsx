'use client';

import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { openModal } = useBooking();

  const links = [
    { name: 'INICIO', href: '/' },
    { name: 'ESPECIALIDADES', href: '#especialidades' },
    { name: 'EQUIPO', href: '#equipo-medico' },
    { name: 'NOSOTROS', href: '#por-que-elegirnos' },
    { name: 'SERVICIOS', href: '/servicios' },
    { name: 'UBICANOS', href: '/servicios/#ubicacion' },
  ];

  const handleClick = (href: string) => {
    setOpen(false);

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
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed inset-x-0 top-0 z-[99999] bg-white/80 backdrop-blur-xl border-b border-sky-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center justify-between">

          {/* LOGO */}
          <button
            onClick={() => handleClick('/')}
            className="flex items-center gap-3 cursor-pointer "
          >
            <img
              src="/logo.png"
              alt="Logo Santa Rosa"
              className="w-12 h-12 object-contain"
            />

            <div className="flex flex-col">
              <span className="text-[15px] font-black text-[#0B2545] uppercase leading-none">
                Centro Médico
              </span>
              <span className="text-[15px] font-black text-[#FF6B00] uppercase leading-none">
                Santa Rosa
              </span>
            </div>
          </button>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((item) => (
              <button
                key={item.name}
                onClick={() => handleClick(item.href)}
                className="cursor-pointer text-xs font-bold text-[#0B2545]/70 hover:text-[#FF6B00] tracking-widest relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF6B00] group-hover:w-full transition-all" />
              </button>
            ))}
          </div>

          {/* CTA DESKTOP */}
          <button 
            onClick={openModal}
            className="hidden md:block bg-[#FF6B00] text-white px-6 py-2.5 rounded-lg font-bold uppercase text-xs hover:bg-[#e66000] transition shadow-lg shadow-orange-500/20"
          >
            Solicitar Atención
          </button>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden cursor-pointer "
            onClick={() => setOpen(true)}
          >
            <Menu className="w-6 h-6 text-[#0B2545]" />
          </button>

        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 z-[999999] bg-black/40 backdrop-blur-sm md:hidden">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35 }}
            className="absolute right-0 top-0 h-full w-[80%] bg-white shadow-xl p-6 flex flex-col"
          >
            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              className="self-end mb-10 cursor-pointer "
            >
              <X className="w-6 h-6 text-[#0B2545]" />
            </button>

            {/* LINKS */}
            <div className="flex flex-col gap-6">
              {links.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleClick(item.href)}
                  className="cursor-pointer  text-left text-sm font-bold text-[#0B2545] tracking-widest hover:text-[#FF6B00]"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* CTA */}
            <button 
              onClick={() => { setOpen(false); openModal(); }}
              className="mt-auto bg-[#FF6B00] text-white py-3 rounded-lg font-bold uppercase text-xs"
            >
              Solicitar Atención
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}