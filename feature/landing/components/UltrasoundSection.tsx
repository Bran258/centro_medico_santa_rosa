"use client";

import { motion } from "framer-motion";
import MotionWrapper from "@/shared/components/MotionWrapper";
import { Activity } from "lucide-react";

export default function UltrasoundSection() {
    const ultrasounds = [
        { name: "Ginecológica", image: "/eco_ginecologica_1777487138258.png" },
        { name: "Partes Blandas", image: "/eco_partes_blandas_1777487124509.png" },
        { name: "Mama", image: "/eco_mama_1777487098012.png" },
        { name: "Doppler", image: "/eco_doppler_1777487022322.png" },
        { name: "Vesícula e Hígado", image: "/eco_vesicula_higado_1777487047916.png" },
        { name: "Renal", image: "/eco_renal_1777487066733.png" },
        { name: "Obstétrica", image: "/eco_obstetrica_1777486943475.png" },
        { name: "Genética", image: "/eco_genetica_1777486975627.png" },
        { name: "Morfológica Fetal", image: "/eco_morfologica_1777486959398.png" },
        { name: "Perfil Biofísico", image: "/eco_perfil_biofisico_1777487167921.png" },
        { name: "Pélvica", image: "/eco_pelvica_1777487083779.png" },
        { name: "Transvaginal", image: "/eco_transvaginal_1777487153121.png" }
    ];

    return (
        <section id="ecografias" className="relative py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <MotionWrapper direction="bottom" className="text-center mb-16">
                    <span className="text-[#FF6B00] font-black uppercase tracking-[0.2em] text-sm">Alta Definición</span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#0B2545] leading-tight mt-4">
                        Ecografías 3D, 4D, 5D y 6D
                    </h2>
                    <p className="mt-4 text-[#1a4b7c] text-lg max-w-2xl mx-auto font-medium">
                        Imágenes médicas de alta resolución para un diagnóstico preciso y confiable.
                    </p>
                </MotionWrapper>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {ultrasounds.map((echo, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative h-48 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-default"
                        >
                            <img 
                                src={echo.image} 
                                alt={echo.name} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/40 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg text-center leading-tight">
                                {echo.name}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
