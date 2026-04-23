"use client";

import Image from "next/image";
import { Heart, Baby, Brain } from "lucide-react";
import { services } from "../data/services";
import MotionWrapper from "@/shared/components/MotionWrapper";

const iconMap = {
    heart: Heart,
    baby: Baby,
    brain: Brain,
};

export default function Especialidades() {
    const featured = services.find((s) => s.featured);
    const others = services.filter((s) => !s.featured);

    return (
        <section
            id="especialidades"
            className="w-full bg-white py-20 relative z-0 pt-30"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* HEADER */}
                <MotionWrapper direction="bottom" delay={0}>
                    <div className="mb-12">
                        <span className="text-[#2D4A9E] text-xs font-bold tracking-widest uppercase">
                            Nuestras Especialidades
                        </span>

                        <h2 className="text-4xl font-bold text-slate-900 mt-4 max-w-2xl leading-tight">
                            Atención integral para cada etapa de tu vida.
                        </h2>
                    </div>
                </MotionWrapper>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* TARJETA GRANDE */}
                    {featured && (
                        <MotionWrapper direction="left" delay={0.1} className="lg:col-span-2">
                            <div className="relative h-[500px] rounded-[2.5rem] group">

                                <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
                                    <Image
                                        src={featured.image!}
                                        alt={featured.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <div className="absolute bottom-10 left-10 text-white max-w-md z-10">
                                    <div className="bg-white/20 backdrop-blur-md w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                                        {(() => {
                                            const Icon =
                                                iconMap[featured.icon as keyof typeof iconMap];
                                            return <Icon size={24} className="text-white" />;
                                        })()}
                                    </div>

                                    <h3 className="text-3xl font-bold mb-3">
                                        {featured.title}
                                    </h3>

                                    <p className="text-white/80">
                                        {featured.description}
                                    </p>
                                </div>
                            </div>
                        </MotionWrapper>
                    )}

                    {/* TARJETAS LATERALES */}
                    <div className="flex flex-col gap-6">
                        {others.map((s, i) => {
                            const Icon = iconMap[s.icon as keyof typeof iconMap];

                            return (
                                <MotionWrapper
                                    key={i}
                                    direction="right"
                                    delay={0.1 + i * 0.1}
                                >
                                    <div
                                        className={`flex-1 p-10 rounded-[2.5rem] flex flex-col justify-between transition-all
                    ${s.highlight
                                                ? "bg-[#F8FAFF] border-2 border-[#AF8FFC] shadow-xl shadow-indigo-100"
                                                : "bg-[#F9FBFB] border border-slate-100 hover:bg-white hover:shadow-lg cursor-pointer"
                                            }`}
                                    >
                                        <div
                                            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.highlight ? "bg-[#4FA9E3]" : "bg-[#75B88D]"
                                                }`}
                                        >
                                            <Icon className="text-white" size={24} />
                                        </div>

                                        <div>
                                            <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                                {s.title}
                                            </h3>

                                            <p className="text-slate-500">
                                                {s.description}
                                            </p>
                                        </div>
                                    </div>
                                </MotionWrapper>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}