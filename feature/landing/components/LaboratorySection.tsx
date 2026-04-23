"use client";

import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import MotionWrapper from "@/shared/components/MotionWrapper";

const LaboratorySection = () => {
    const points = [
        "Perfiles bioquímicos completos",
        "Exámenes de hematología y coagulación",
        "Inmunología y marcadores tumorales"
    ];

    return (
        <section className="w-full max-w-7xl mx-auto px-6 py-20 bg-white">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* IMAGEN */}
                <MotionWrapper direction="left">
                    <div className="relative h-[400px] w-full rounded-[2.5rem] overflow-hidden shadow-lg">
                        <Image
                            src="/microscope-lab.jpg"
                            alt="Laboratorio Clínico"
                            fill
                            className="object-cover"
                        />
                    </div>
                </MotionWrapper>

                {/* CONTENIDO */}
                <div className="space-y-8">

                    {/* ICONO */}
                    <MotionWrapper direction="top" delay={0.1}>
                        <div className="bg-[#108542] w-12 h-12 rounded-xl flex items-center justify-center shadow-md shadow-green-100">
                            <svg
                                className="text-white w-6 h-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M6 3h12l-2 8H8l-2-8z" />
                                <path d="M8 11v10h8V11" />
                            </svg>
                        </div>
                    </MotionWrapper>

                    {/* TEXTO */}
                    <MotionWrapper direction="bottom" delay={0.2}>
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                                Laboratorio Clínico
                            </h2>

                            <p className="text-slate-500 text-sm leading-relaxed max-w-lg font-medium">
                                Resultados precisos y rápidos respaldados por tecnología automatizada.
                                Garantizamos la máxima confidencialidad y rigor en cada análisis.
                            </p>
                        </div>
                    </MotionWrapper>

                    {/* LISTA */}
                    <MotionWrapper direction="bottom" delay={0.3}>
                        <ul className="space-y-4">
                            {points.map((point, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-[#B35E26]" size={18} />
                                    <span className="text-slate-600 text-sm font-semibold">
                                        {point}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </MotionWrapper>

                    {/* BOTÓN */}
                    <MotionWrapper direction="bottom" delay={0.4}>
                        <div className="pt-4">
                            <button className="flex items-center gap-2 bg-[#B35E26] text-white px-8 py-3.5 rounded-full font-bold text-sm hover:opacity-90 transition-all shadow-md shadow-orange-100">
                                Consultar Exámenes <ArrowRight size={16} />
                            </button>
                        </div>
                    </MotionWrapper>

                </div>

            </div>
        </section>
    );
};

export default LaboratorySection;