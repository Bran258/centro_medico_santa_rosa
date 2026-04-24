"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, ArrowRight, Microscope } from "lucide-react";

export default function LaboratorySection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yImage = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

    const points = [
        "Perfiles bioquímicos completos",
        "Exámenes de hematología y coagulación",
        "Inmunología y marcadores tumorales",
        "Resultados en línea las 24 horas"
    ];

    return (
        <section id="laboratorio" ref={containerRef} className="relative py-24 bg-white overflow-hidden">
            
            {/* Elementos decorativos */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-sky-100/50 rounded-full blur-[80px] pointer-events-none -z-10"></div>
            <div className="absolute bottom-0 left-[-100px] w-[300px] h-[300px] bg-[#FF6B00]/10 rounded-full blur-[60px] pointer-events-none -z-10"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* CONTENIDO TEXTUAL */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8 order-2 lg:order-1"
                    >
                        <div className="w-16 h-16 bg-[#eef6fc] rounded-2xl flex items-center justify-center shadow-inner">
                            <Microscope className="text-[#FF6B00] w-8 h-8" />
                        </div>

                        <div className="space-y-4">
                            <span className="text-[#FF6B00] font-black uppercase tracking-[0.2em] text-sm">Diagnóstico de Precisión</span>
                            <h2 className="text-4xl md:text-5xl font-black text-[#0B2545] leading-tight">
                                Laboratorio <br /> Clínico Avanzado
                            </h2>
                            <p className="text-[#1a4b7c] text-lg leading-relaxed font-medium border-l-4 border-[#FF6B00] pl-4 max-w-md">
                                Resultados precisos y rápidos respaldados por tecnología automatizada. Garantizamos máxima confidencialidad.
                            </p>
                        </div>

                        <ul className="space-y-4 pt-2">
                            {points.map((point, index) => (
                                <motion.li 
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (index * 0.1) }}
                                    className="flex items-center gap-3"
                                >
                                    <div className="bg-[#eef6fc] p-1 rounded-full">
                                        <CheckCircle2 className="text-[#FF6B00]" size={18} />
                                    </div>
                                    <span className="text-[#0B2545] font-semibold">
                                        {point}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="pt-6">
                            <button className="flex items-center gap-2 bg-[#0B2545] text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-[#1a4b7c] transition-all shadow-lg hover:-translate-y-0.5 group">
                                Consultar Exámenes 
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </motion.div>

                    {/* IMAGEN CON PARALLAX */}
                    <div className="relative order-1 lg:order-2 h-[500px] lg:h-[600px] w-full">
                        {/* Contenedor de la imagen con overflow-hidden */}
                        <div className="absolute inset-0 rounded-[40px] overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-[#0B2545]/10 z-10"></div>
                            <motion.img
                                style={{ y: yImage, scale: scaleImage }}
                                src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800"
                                alt="Laboratorio Clínico Moderno"
                                className="w-full h-[120%] object-cover object-center absolute top-[-10%]"
                            />
                        </div>
                        
                        {/* Tarjeta Flotante (Fuera del overflow-hidden para no cortarse) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="absolute bottom-10 -left-6 lg:-left-12 bg-white p-5 pr-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20 flex items-center gap-4"
                        >
                            <div className="w-14 h-14 bg-[#FF6B00] rounded-full flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/40">
                                24h
                            </div>
                            <div>
                                <p className="text-[#0B2545] font-black text-xl leading-none mb-1">Resultados</p>
                                <p className="text-slate-500 text-sm font-medium">En tiempo récord</p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}