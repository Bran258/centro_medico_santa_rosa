"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative w-full min-h-[calc(100vh-100px)] bg-[#F9F8F3] overflow-hidden flex items-center px-6 md:px-20 py-16">

            {/* BACKGROUND */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">
                <div className="absolute top-10 right-[10%] w-[500px] h-[600px] opacity-40">
                    <img
                        src="/leaves-bg.png"
                        alt="background decor"
                        className="object-contain w-full h-full"
                    />
                </div>
            </div>

            {/* CONTENIDO */}
            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">

                {/* TEXTO */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                            Cuidamos tu salud con <br />
                            <span className="text-[#B35E26]">confianza y profesionalismo</span>
                        </h1>
                        <p className="text-slate-600 text-lg max-w-lg leading-relaxed">
                            Un espacio diseñado para tu bienestar, combinando la mejor tecnología médica con un trato humano excepcional.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 bg-gradient-to-r from-[#B35E26] to-[#D98A41] text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-orange-200 transition-all">
                            Agendar cita <ArrowRight size={18} />
                        </button>
                        <button className="border border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-white transition-all">
                            Ver servicios
                        </button>
                    </div>

                    <div className="flex items-center gap-3 pt-8">
                        <div className="w-12 h-1.5 bg-[#B35E26] rounded-full" />
                        <div className="w-8 h-1.5 bg-slate-200 rounded-full" />
                        <div className="w-8 h-1.5 bg-slate-200 rounded-full" />
                    </div>
                </div>

                {/* TARJETAS */}
                <div className="relative h-[400px] hidden lg:block">

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="absolute top-0 right-10 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white flex items-center gap-4 w-64"
                    >
                        <div className="bg-green-100 p-3 rounded-full text-green-600">
                            <Phone size={24} fill="currentColor" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-800">Atención 24/7</p>
                            <p className="text-xs text-slate-500 font-medium uppercase tracking-tighter">Emergencias</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="absolute top-32 right-0 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white w-72"
                    >
                        <div className="flex -space-x-3 mb-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-200">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                                </div>
                            ))}
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-500 flex items-center justify-center text-[10px] text-white font-bold">
                                +5k
                            </div>
                        </div>
                        <p className="text-sm text-slate-700 leading-snug">
                            Pacientes confían en nuestro cuidado integral.
                        </p>
                    </motion.div>

                </div>
            </div>

            {/* BOTONES */}
            <div className="absolute bottom-10 right-10 flex gap-4 z-20">
                <button className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors shadow-sm">
                    <ChevronLeft size={24} />
                </button>
                <button className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors shadow-sm">
                    <ChevronRight size={24} />
                </button>
            </div>

        </section>
    );
}