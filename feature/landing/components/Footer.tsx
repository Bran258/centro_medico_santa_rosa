"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Calendar } from "lucide-react";
import MotionWrapper from "@/shared/components/MotionWrapper";
import LegalModal from "@/shared/components/LegalModal";
import { termsContent, privacyContent } from "../data/Legal";

export default function Footer() {
    const footerLinks = [
        { label: "Nosotros", href: "/#nosotros" },
        { label: "Laboratorio", href: "/servicios/#laboratorio" },
        { label: "Nuestro equipo", href: "/#equipo-medico" },
        { label: "Ubicanos", href: "/servicios/#ubicacion" },
    ];

    return (
        <footer className="w-full bg-[#0B2545] pt-16 pb-8 text-white text-sm">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">

                    {/* COLUMNA 1 */}
                    <MotionWrapper direction="bottom" className="space-y-6">

                        <div className="flex items-center gap-3 mb-2">
                            <img
                                src="/logo.png"
                                alt="Logo"
                                className="h-10 w-auto"
                                onError={(e) => (e.currentTarget.style.display = "none")}
                            />

                            <div className="flex flex-col">
                                <span className="text-xl font-black leading-none tracking-tight">
                                    CENTRO MÉDICO
                                </span>
                                <span className="text-sm font-black text-[#FF6B00] uppercase mt-1">
                                    SANTA ROSA
                                </span>
                            </div>
                        </div>

                        <p className="font-medium text-white/90">
                            Toda una vida contigo
                        </p>

                        <div className="pt-2 space-y-3">
                            <p className="font-bold">Síguenos en</p>

                            <div className="flex items-center gap-3">
                                {["facebook", "instagram", "tiktok", "linkedin", "youtube"].map((item) => (
                                    <a
                                        key={item}
                                        href="#"
                                        className="hover:text-[#FF6B00] transition-colors"
                                    >
                                        ●
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 space-y-2 flex flex-col">

                            <LegalModal
                                title="Términos y Condiciones"
                                content={termsContent}
                                triggerText="Términos y Condiciones"
                            />

                            <LegalModal
                                title="Política de Privacidad"
                                content={privacyContent}
                                triggerText="Política de Privacidad"
                            />

                        </div>



                    </MotionWrapper>

                    {/* COLUMNA 2 */}
                    <MotionWrapper direction="bottom" delay={0.1} className="space-y-6">
                        <h3 className="font-bold text-base">Contacto</h3>

                        <div className="space-y-5">
                            <div className="flex gap-3">
                                <Phone size={18} />
                                <div>
                                    <p>(01) 224-2224</p>
                                    <p>(01) 224-2226</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Mail size={18} />
                                <p>contacto@santarosa.com.pe</p>
                            </div>

                            <div className="flex gap-3">
                                <MapPin size={18} />
                                <p>Av. Principal 1234, Lima</p>
                            </div>
                        </div>
                    </MotionWrapper>

                    {/* COLUMNA 3 */}
                    <MotionWrapper direction="bottom" delay={0.2} className="space-y-6">
                        <h3 className="font-bold text-base">Horarios</h3>

                        <div className="space-y-5">
                            <div className="flex gap-3">
                                <Clock size={18} />
                                <div>
                                    <p className="font-medium">Emergencias 24/7</p>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Calendar size={18} />
                                <div>
                                    <p className="font-bold">Lunes a Sábado</p>
                                    <p>7:00 a.m. - 8:00 p.m.</p>
                                </div>
                            </div>
                        </div>
                    </MotionWrapper>

                    {/* COLUMNA 4 */}
                    <MotionWrapper direction="bottom" delay={0.3} className="space-y-6">
                        <h3 className="font-bold text-base">Enlaces útiles</h3>

                        <ul className="space-y-3">
                            {footerLinks.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="hover:text-white/80 transition">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </MotionWrapper>

                </div>

                {/* BOTTOM */}
                <MotionWrapper direction="bottom" delay={0.4}>
                    <div className="pt-6 border-t border-white/20 text-center">
                        <p className="text-white/70">
                            © {new Date().getFullYear()} Centro Médico Santa Rosa
                        </p>
                    </div>
                </MotionWrapper>

            </div>
        </footer>
    );
}