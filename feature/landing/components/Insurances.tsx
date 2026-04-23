"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse, Activity, Crosshair, Users, Stethoscope } from "lucide-react";

const insurances = [
  { id: 1, name: "Pacífico Seguros", icon: <ShieldCheck className="w-8 h-8" /> },
  { id: 2, name: "Rimac EPS", icon: <HeartPulse className="w-8 h-8" /> },
  { id: 3, name: "Mapfre Salud", icon: <Activity className="w-8 h-8" /> },
  { id: 4, name: "Sanitas", icon: <Crosshair className="w-8 h-8" /> },
  { id: 5, name: "La Positiva", icon: <Users className="w-8 h-8" /> },
  { id: 6, name: "Seguro Médico Nacional", icon: <Stethoscope className="w-8 h-8" /> },
];

export default function Insurances() {
  // Duplicar el arreglo para crear el efecto infinito de marquee
  const duplicatedInsurances = [...insurances, ...insurances, ...insurances];

  return (
    <section className="relative py-12 bg-white overflow-hidden border-t border-sky-100">
      
      {/* Elementos decorativos asimétricos */}
      <div className="absolute top-0 right-1/4 w-[600px] h-full bg-gradient-to-r from-transparent via-[#eef6fc] to-transparent skew-x-[-30deg] z-0 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 mb-8 relative z-10 flex flex-col items-center">
        <h3 className="text-sm font-black text-[#FF6B00] uppercase tracking-[0.2em] mb-2 text-center">Convenios</h3>
        <p className="text-2xl font-bold text-[#0B2545] text-center">Trabajamos con las mejores aseguradoras</p>
      </div>

      <div className="relative flex overflow-hidden z-10 group">
        
        {/* Gradientes laterales para difuminar los bordes */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>

        <motion.div
          className="flex whitespace-nowrap gap-12 sm:gap-24 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 35, // Tiempo que tarda en dar la vuelta (más alto = más lento)
            repeat: Infinity,
          }}
        >
          {duplicatedInsurances.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center gap-3 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-500 cursor-pointer text-[#1a4b7c]"
            >
              {item.icon}
              <span className="text-xl font-black uppercase tracking-tight">{item.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
