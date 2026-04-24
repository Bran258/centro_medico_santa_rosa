"use client";

import { motion } from 'framer-motion';
import { BadgeCheck, Leaf, Microscope } from 'lucide-react';

export default function FeaturesSection() {
    const features = [
        {
            icon: <BadgeCheck className="text-white w-8 h-8" />,
            title: "Acreditación Internacional",
            description: "Nuestros protocolos superan los más altos estándares globales de seguridad y cuidado del paciente.",
            delay: 0.1
        },
        {
            icon: <Leaf className="text-white w-8 h-8" />,
            title: "Entorno Sanador",
            description: "Instalaciones diseñadas bajo principios de arquitectura biosaludable para reducir el estrés de tu visita.",
            delay: 0.2
        },
        {
            icon: <Microscope className="text-white w-8 h-8" />,
            title: "Tecnología de Punta",
            description: "Resultados rápidos y precisos sin necesidad de traslados adicionales gracias a nuestro equipo propio.",
            delay: 0.3
        }
    ];

    return (
        <section id="por-que-elegirnos" className="w-full bg-white py-24 relative overflow-hidden">
            
            {/* Elementos Decorativos */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-sky-200 to-transparent"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-sky-50 rounded-[100%] blur-[80px] -z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <span className="text-[#FF6B00] text-sm font-black tracking-[0.2em] uppercase block mb-4">
                        Por qué elegirnos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0B2545] leading-tight">
                        La diferencia está en el <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-orange-400 relative inline-block">
                            detalle clínico.
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-orange-200/50" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                            </svg>
                        </span>
                    </h2>
                </motion.div>

                <div className="cursor-pointer  grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: item.delay, duration: 0.5, ease: "easeOut" }}
                            className="group relative bg-white rounded-[2rem] p-10 text-center border border-sky-100 hover:border-sky-200 shadow-lg shadow-sky-900/5 hover:shadow-2xl hover:shadow-[#0B2545]/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Hover background effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#eef6fc] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-20 h-20 bg-[#0B2545] rounded-3xl rotate-3 group-hover:rotate-12 transition-transform duration-500 flex items-center justify-center mb-8 shadow-xl shadow-[#0B2545]/20">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"></div>
                                    {item.icon}
                                </div>
                                
                                <h3 className="text-2xl font-black text-[#0B2545] mb-4 group-hover:text-[#FF6B00] transition-colors duration-300">
                                    {item.title}
                                </h3>
                                
                                <p className="text-[#1a4b7c] font-medium leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}