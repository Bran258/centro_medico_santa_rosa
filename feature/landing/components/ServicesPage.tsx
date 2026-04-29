import MotionWrapper from "@/shared/components/MotionWrapper";
import { services } from "../data/services";
import LaboratorySection from "./LaboratorySection";
import { LocationSection } from "./LocationSection";
import UltrasoundSection from "./UltrasoundSection";
import TopicoSection from "./TopicoSection";

export default function ServicesPage() {
    return (
        <>
            <section className="min-h-screen bg-[#f8fafb] py-24 px-6">

                {/* HEADER EDITORIAL */}
                <MotionWrapper direction="bottom" className="max-w-7xl mx-auto mb-10">
                    <p className="text-[#006397] uppercase tracking-[0.2em] text-xs font-semibold">
                        CENTRO MÉDICO SANTA ROSA
                    </p>

                    <h1 className="mt-4 text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                        Nuestros servicios médicos
                    </h1>

                    <p className="mt-6 text-slate-500 text-lg max-w-2xl leading-relaxed">
                        Atención clínica especializada con enfoque humano, tecnología avanzada y experiencia médica de alto nivel.
                    </p>
                </MotionWrapper>

                {/* GRID 3 COLUMNAS */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {services.map((s, i) => (
                        <MotionWrapper
                            key={i}
                            direction="bottom"
                            delay={i * 0.05}
                        >
                            <div className="
                            group relative rounded-3xl p-7
                            bg-white/70 backdrop-blur-md
                            shadow-[0_20px_60px_rgba(0,0,0,0.06)]
                            hover:shadow-[0_30px_80px_rgba(0,0,0,0.10)]
                            transition-all duration-500
                            overflow-hidden
                        ">

                                {/* ACCENT GLOW */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-[#f57c00]/5 to-[#006397]/5" />

                                <div className="relative z-10 flex flex-col justify-between h-full">

                                    {/* TOP */}
                                    <div className="space-y-4">

                                        <div className="flex items-start justify-between gap-4">
                                            <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
                                                {s.title}
                                            </h2>

                                            <div className="w-10 h-10 rounded-full bg-[#006397]/10 text-[#006397] flex items-center justify-center text-xs font-semibold">
                                                {String(i + 1).padStart(2, "0")}
                                            </div>
                                        </div>

                                        <p className="text-slate-500 text-sm leading-relaxed">
                                            {s.description}
                                        </p>
                                    </div>

                                    {/* BOTTOM LINE (MEJORADO Y MÁS SUAVE) */}
                                    <div className="mt-5 w-1/2 h-px bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />

                                </div>
                            </div>
                        </MotionWrapper>
                    ))}

                </div>
            </section>
            {/* ===================== ULTRASOUND SECTION ===================== */}
            <UltrasoundSection />
            
            {/* ===================== TOPICO SECTION ===================== */}
            <TopicoSection />

            {/* ===================== LAB SECTION ===================== */}
            <LaboratorySection />
            
            {/* ===================== LOCATION SECTION ===================== */}
            <LocationSection/>
        </>

    );
}