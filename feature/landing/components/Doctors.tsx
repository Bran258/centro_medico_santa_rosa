"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Star } from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dra. Elena Vargas",
    specialty: "Cardiología",
    desc: "Especialista en prevención y tratamiento de enfermedades cardiovasculares con más de 15 años de experiencia.",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    delay: 0,
  },
  {
    id: 2,
    name: "Dr. Carlos Mendoza",
    specialty: "Neurología",
    desc: "Experto en trastornos del sistema nervioso, migrañas crónicas y rehabilitación neurológica avanzada.",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    delay: 0.2,
  },
  {
    id: 3,
    name: "Dra. Sofía Reyes",
    specialty: "Pediatría",
    desc: "Dedicada al cuidado integral, crecimiento y desarrollo de niños desde recién nacidos hasta la adolescencia.",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    delay: 0.4,
  }
];

export default function Doctors() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBackground1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yBackground2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} id="equipo-medico" className="relative py-32 bg-[#0B2545] overflow-hidden">
      
      {/* Background Parallax Decorators */}
      <motion.div style={{ y: yBackground1 }} className="absolute top-20 left-10 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[80px] pointer-events-none"></motion.div>
      <motion.div style={{ y: yBackground2 }} className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#FF6B00]/10 rounded-full blur-[100px] pointer-events-none"></motion.div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.02),transparent)] skew-x-[-20deg] border-l border-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF6B00] font-black uppercase tracking-[0.2em] text-sm block mb-4"
            >
              Nuestro Equipo Médico
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight"
            >
              Profesionales que <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-white">cuidan de ti</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <button className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm border-b-2 border-[#FF6B00] pb-1 hover:text-[#FF6B00] transition-colors group">
              Ver todo el staff
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: doc.delay, ease: "easeOut" }}
              whileHover={{ y: -15 }}
              className="group relative bg-white/5 backdrop-blur-md rounded-[30px] border border-white/10 overflow-hidden"
            >
              {/* Imagen del Doctor con recorte poligonal moderno */}
              <div className="relative h-80 overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)' }}>
                <div className="absolute inset-0 bg-[#FF6B00]/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                <img 
                  src={doc.img} 
                  alt={doc.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="p-8 pt-4 relative">
                {/* Elemento decorativo flotante en el borde de la imagen */}
                <div className="absolute -top-8 right-8 w-12 h-12 bg-[#FF6B00] rounded-xl rotate-12 flex items-center justify-center shadow-lg group-hover:rotate-0 transition-transform duration-500">
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-2xl font-black text-white mb-1 group-hover:text-sky-300 transition-colors">
                  {doc.name}
                </h3>
                <p className="text-[#FF6B00] font-bold text-sm tracking-widest uppercase mb-4">
                  {doc.specialty}
                </p>
                <p className="text-white/60 text-sm leading-relaxed font-medium mb-8">
                  {doc.desc}
                </p>

                <button className="w-full py-4 rounded-xl bg-white/10 text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#0B2545] transition-all duration-300 border border-white/5">
                  Agendar Cita
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
