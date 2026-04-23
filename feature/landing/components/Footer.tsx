'use client';

import MotionWrapper from '@/shared/components/MotionWrapper';
import Link from 'next/link';


export default function Footer() {
    return (
        <footer className="w-full bg-white pt-10">

            <div className="w-full">

                <div className="border-2 border-[#AF8FFC]/30 rounded-t-3xl px-8 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* Columna 1 */}
                    <MotionWrapper direction="bottom">
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-[#2D4A9E]">
                                Centro Médico Santa Rosa
                            </h2>

                            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                                Priorizamos tu salud con atención personalizada y tecnología de vanguardia. Tu bienestar, nuestra misión.
                            </p>

                            <p className="text-slate-400 text-xs pt-4">
                                © {new Date().getFullYear()} Centro Médico Santa Rosa
                            </p>
                        </div>
                    </MotionWrapper>

                    {/* Columna 2 */}
                    <MotionWrapper direction="bottom" delay={0.1}>
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-slate-800">
                                Enlaces rápidos
                            </h3>

                            <ul className="space-y-3">
                                <li>
                                    <Link href="/privacy" className="text-slate-400 hover:text-[#AF8FFC] text-sm transition-colors">
                                        Política de privacidad
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="text-slate-400 hover:text-[#AF8FFC] text-sm transition-colors">
                                        Términos de servicio
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </MotionWrapper>

                    {/* Columna 3 */}
                    <MotionWrapper direction="bottom" delay={0.2}>
                        <div className="space-y-6">
                            <h3 className="text-lg font-bold text-slate-800">
                                Recursos para pacientes
                            </h3>

                            <ul className="space-y-3">
                                <li>
                                    <Link href="/portal" className="text-slate-400 hover:text-[#AF8FFC] text-sm transition-colors">
                                        Portal del paciente
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/emergency" className="text-slate-400 hover:text-[#AF8FFC] text-sm transition-colors">
                                        Contacto de emergencia
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </MotionWrapper>

                </div>
            </div>
        </footer>
    );
}