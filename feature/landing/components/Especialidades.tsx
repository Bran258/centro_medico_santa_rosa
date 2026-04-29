"use client";

import { motion } from "framer-motion";
import { Heart, Baby, Brain, ArrowRight, Stethoscope, User, Activity, Bone, Microscope } from "lucide-react";
import { services } from "../data/services";
import Link from "next/link";

const iconMap = {
    heart: Heart,
    baby: Baby,
    brain: Brain,
    stethoscope: Stethoscope,
    user: User,
    activity: Activity,
    bone: Bone,
    microscope: Microscope,
};

export default function Especialidades() {
    const featured = services.find((s) => s.featured);
    const others = services.filter((s) => !s.featured).slice(0, 2);

    return (
        <section id="especialidades" className="w-full bg-[#f4f9fd] py-24 relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-200/40 rounded-full blur-[100px] pointer-events-none -z-10"></div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

                {/* HEADER */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div className="max-w-2xl">
                        <span className="text-[#FF6B00] text-sm font-black tracking-[0.2em] uppercase block mb-4">
                            Nuestras Especialidades
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-[#0B2545] leading-tight">
                            Atención integral para <br /> cada etapa de tu vida.
                        </h2>
                    </div>
                    <Link href="/servicios" className="cursor-pointer hidden md:flex items-center gap-2 text-[#0B2545] font-bold uppercase tracking-widest text-sm border-b-2 border-[#FF6B00] pb-1 hover:text-[#FF6B00] transition-colors group">
                        Ver nuestros servicios
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* TARJETA GRANDE */}
                    {featured && (
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2 group relative h-[500px] rounded-[40px] overflow-hidden shadow-xl"
                        >
                            <img
                                src={featured.image!}
                                alt={featured.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/40 to-transparent" />

                            <div className="absolute bottom-12 left-10 right-10 text-white z-10">
                                <div className="bg-[#FF6B00] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/40">
                                    {(() => {
                                        const Icon = iconMap[featured.icon as keyof typeof iconMap];
                                        return <Icon size={32} className="text-white" />;
                                    })()}
                                </div>
                                <h3 className="text-4xl font-black mb-4">{featured.title}</h3>
                                <p className="text-white/80 text-lg font-medium max-w-lg mb-6">
                                    {featured.description}
                                </p>
                                <Link href="/servicios" className="cursor-pointer bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-2.5 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#0B2545] transition-colors">
                                    Conocer más
                                </Link>
                            </div>
                        </motion.div>
                    )}

                    {/* TARJETAS LATERALES */}
                    <div className="flex flex-col gap-8">
                        {others.map((s, i) => {
                            const Icon = iconMap[s.icon as keyof typeof iconMap];

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className="flex-1 bg-white p-10 rounded-[40px] flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-sky-100 group cursor-pointer relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-[100px] -z-0 transition-transform duration-500 group-hover:scale-110"></div>

                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 relative z-10 bg-[#eef6fc] group-hover:bg-[#FF6B00] transition-colors duration-300">
                                        <Icon className="text-[#0B2545] group-hover:text-white transition-colors duration-300" size={28} />
                                    </div>

                                    <div className="relative z-10">
                                        <h3 className="text-2xl font-black text-[#0B2545] mb-4 group-hover:text-[#FF6B00] transition-colors">
                                            {s.title}
                                        </h3>
                                        <p className="text-[#1a4b7c] font-medium leading-relaxed">
                                            {s.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
}