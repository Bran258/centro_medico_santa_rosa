"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import MotionWrapper from "@/shared/components/MotionWrapper";

export default function TopicoSection() {
    const procedures = [
        "Nebulizaciones", "Curaciones", "Inyectables",
        "Canalizaciones de vías", "Extracción de uñero", "Administración de vitaminas",
        "Lavado de oídos", "Retiro de implante", "Retiro de DIU",
        "Cirugía menor (suturas)", "Cauterización de verruga", "Extracción de cuerpo extraño"
    ];

    return (
        <section id="topico" className="relative py-24 bg-[#f8fafb] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <MotionWrapper direction="bottom" className="text-center mb-16">
                    <span className="text-[#FF6B00] font-black uppercase tracking-[0.2em] text-sm">Procedimientos Menores</span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0B2545] leading-tight mt-4">
                        Servicio de Tópico
                    </h2>
                    <p className="mt-4 text-[#1a4b7c] text-lg max-w-2xl mx-auto font-medium">
                        Atención rápida y segura para procedimientos menores con personal calificado.
                    </p>
                </MotionWrapper>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {procedures.map((proc, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow"
                        >
                            <div className="bg-[#eef6fc] p-2 rounded-xl">
                                <CheckCircle2 className="text-[#FF6B00]" size={20} />
                            </div>
                            <span className="text-[#0B2545] font-semibold">
                                {proc}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
