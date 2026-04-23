import React from 'react';
import Image from 'next/image';
import { BadgeCheck, Leaf, Microscope } from 'lucide-react';
import MotionWrapper from '@/shared/components/MotionWrapper';


const FeaturesSection = () => {
    const features = [
        {
            icon: <BadgeCheck className="text-[#B35E26]" size={24} />,
            title: "Acreditación Internacional",
            description: "Nuestros protocolos superan los estándares globales de seguridad del paciente."
        },
        {
            icon: <Leaf className="text-[#B35E26]" size={24} />,
            title: "Entorno Sanador",
            description: "Instalaciones diseñadas bajo principios de arquitectura biosaludable para reducir el estrés."
        },
        {
            icon: <Microscope className="text-[#B35E26]" size={24} />,
            title: "Laboratorio Propio",
            description: "Resultados rápidos y precisos sin necesidad de traslados adicionales."
        }
    ];

    return (
        <section id="por-que-elegirnos" className="w-full max-w-7xl mx-auto px-6 py-24 bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* IZQUIERDA */}
                <div className="space-y-12">

                    <MotionWrapper direction="bottom">
                        <div className="space-y-4">
                            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
                                La diferencia está en el <br />
                                <span className="text-[#2D4A9E] italic font-medium">
                                    detalle clínico.
                                </span>
                            </h2>
                        </div>
                    </MotionWrapper>

                    <div className="space-y-10">
                        {features.map((item, index) => (
                            <MotionWrapper
                                key={index}
                                direction="left"
                                delay={index * 0.15}
                            >
                                <div className="flex gap-5">
                                    <div className="flex-shrink-0 mt-1">
                                        {item.icon}
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold text-slate-800">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </MotionWrapper>
                        ))}
                    </div>

                </div>

                {/* DERECHA */}
                <div className="relative">

                    <MotionWrapper direction="right">
                        <div className="relative z-0 ml-auto w-[90%] aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                            <Image
                                src="/clinic-hallway.jpg"
                                alt="Instalaciones clínicas"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </MotionWrapper>

                    <MotionWrapper direction="bottom" delay={0.2}>
                        <div className="absolute -bottom-12 left-0 z-10 w-[55%] aspect-square rounded-[2.5rem] overflow-hidden border-[12px] border-white shadow-2xl">
                            <Image
                                src="/doctor-working.jpg"
                                alt="Detalle clínico"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </MotionWrapper>

                </div>

            </div>
        </section>
    );
};

export default FeaturesSection;