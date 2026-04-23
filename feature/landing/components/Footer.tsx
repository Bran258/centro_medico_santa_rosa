'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Calendar } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-[#0B2545] pt-16 pb-8 text-white text-sm">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
                    
                    {/* Columna 1: Logo, Redes y Legales */}
                    <div className="space-y-6">
                        {/* Logo */}
                        <div className="flex items-center gap-3 mb-2">
                            <img src="/logo.png" alt="Logo" className="h-10 w-auto" onError={(e) => e.currentTarget.style.display = 'none'} />
                            <div className="flex flex-col">
                                <span className="text-xl font-black leading-none tracking-tight">CENTRO MÉDICO</span>
                                <span className="text-sm font-black text-[#FF6B00] leading-none tracking-widest uppercase mt-1">SANTA ROSA</span>
                            </div>
                        </div>

                        <p className="font-medium text-white/90">
                            Toda una vida contigo
                        </p>

                        <div className="pt-2 space-y-3">
                            <p className="font-bold">Síguenos en</p>
                            <div className="flex items-center gap-3">
                                {/* Facebook */}
                                <a href="#" className="hover:text-[#FF6B00] transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                                </a>
                                {/* Instagram */}
                                <a href="#" className="hover:text-[#FF6B00] transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </a>
                                {/* TikTok */}
                                <a href="#" className="hover:text-[#FF6B00] transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                                </a>
                                {/* LinkedIn */}
                                <a href="#" className="hover:text-[#FF6B00] transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                </a>
                                {/* YouTube */}
                                <a href="#" className="hover:text-[#FF6B00] transition-colors">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21.582 6.186a2.685 2.685 0 0 0-1.884-1.9C18.04 3.847 12 3.847 12 3.847s-6.04 0-7.698.438A2.685 2.685 0 0 0 2.418 6.186C2 7.868 2 12 2 12s0 4.132.418 5.814a2.685 2.685 0 0 0 1.884 1.9c1.658.438 7.698.438 7.698.438s6.04 0 7.698-.438a2.685 2.685 0 0 0 1.884-1.9C22 16.132 22 12 22 12s0-4.132-.418-5.814zM9.996 15.54V8.46l6.398 3.54-6.398 3.54z"/></svg>
                                </a>
                            </div>
                        </div>

                        <div className="pt-4 space-y-2 flex flex-col">
                            <Link href="/terms" className="hover:underline hover:text-white/80 transition-all inline-block w-fit">Términos y condiciones</Link>
                            <Link href="/cookies" className="hover:underline hover:text-white/80 transition-all inline-block w-fit">Política de cookies</Link>
                            <Link href="/privacy" className="hover:underline hover:text-white/80 transition-all inline-block w-fit">Política de privacidad</Link>
                        </div>
                    </div>

                    {/* Columna 2: Contacto */}
                    <div className="space-y-6 lg:pl-4">
                        <h3 className="font-bold text-white text-base">Contacto</h3>
                        
                        <div className="space-y-5">
                            <div className="flex items-start gap-3">
                                <Phone size={18} className="shrink-0 mt-1" />
                                <div className="flex flex-col">
                                    <a href="tel:012242224" className="hover:underline">(01) 224-2224</a>
                                    <a href="tel:012242226" className="hover:underline">(01) 224-2226</a>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <Mail size={18} className="shrink-0" />
                                <a href="mailto:contacto@santarosa.com.pe" className="hover:underline">contacto@santarosa.com.pe</a>
                            </div>
                            
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="shrink-0 mt-1" />
                                <span className="leading-relaxed">
                                    Av. Principal 1234, Distrito Médico,<br />Lima
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Columna 3: Horarios */}
                    <div className="space-y-6">
                        <h3 className="font-bold text-white text-base">Horarios</h3>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-3">
                                <Clock size={18} className="shrink-0 mt-1" />
                                <div className="flex flex-col">
                                    <span className="font-medium">Emergencias 24/7</span>
                                    <span>Todos los días</span>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-3">
                                <Calendar size={18} className="shrink-0 mt-1" />
                                <div className="flex flex-col">
                                    <span className="font-medium mb-1">Consultas</span>
                                    <span className="font-bold">Lunes a Sábado:</span>
                                    <span>7:00 a.m. — 8:00 p.m.</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Columna 4: Enlaces Útiles */}
                    <div className="space-y-6">
                        <h3 className="font-bold text-white text-base">Enlaces útiles</h3>
                        
                        <ul className="space-y-3 flex flex-col">
                            {[
                                'Nosotros', 
                                'Departamento Internacional', 
                                'Solicitud de Registro Médico', 
                                'Resultados de Laboratorio', 
                                'Beneficiario Final', 
                                'PEAS', 
                                'Derechos ARCO', 
                                'Canal de Integridad'
                            ].map((item, i) => (
                                <li key={i}>
                                    <Link href="#" className="hover:underline hover:text-white/80 transition-all">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-6 border-t border-white/20 text-center">
                    <p className="text-white/70">
                        © {new Date().getFullYear()} Centro Médico Santa Rosa — Todos los derechos reservados
                    </p>
                </div>

            </div>
        </footer>
    );
}