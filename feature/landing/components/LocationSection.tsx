// src/features/medical-center/components/LocationSection.tsx
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation, Calendar } from 'lucide-react';
import { Maplibre } from '@/shared/components/Maplibre';
import { useBooking } from '../context/BookingContext';

const COORDINATES: [number, number] = [-69.1828437383649, -12.59956511699476]; // Av. Fitzcarrald 252, Puerto Maldonado

export const LocationSection = () => {
    const { openModal } = useBooking();
    return (
        <section id="ubicacion"  className="py-24 bg-white">
            <div className="container mx-auto px-6">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Columna de Texto e Información (5/12) */}
                    <div className="lg:col-span-5 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-sm font-bold text-[#FF6B00] tracking-[0.2em] uppercase mb-3">
                                Ubicación
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                                Estamos cerca de ti para <span className="text-blue-600">cuidarte.</span>
                            </h3>
                        </motion.div>

                        <div className="space-y-6">
                            <InfoItem
                                icon={<MapPin className="text-blue-600" />}
                                title="Dirección Principal"
                                desc="Av. Fitzcarrald Nº 252"
                            />
                            <InfoItem
                                icon={<Clock className="text-blue-600" />}
                                title="Horario de Atención"
                                desc="Lun - Sáb: 7:00 AM - 8:00 PM"
                            />
                            <InfoItem
                                icon={<Phone className="text-blue-600" />}
                                title="Central Telefónica"
                                desc="951 779 412 / 930 110 018"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button 
                                onClick={openModal}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
                            >
                                <Calendar size={20} />
                                Solicitar Atención
                            </button>
                            <a
                                href={`https://www.google.com/maps?q=${COORDINATES[1]},${COORDINATES[0]}`}
                                target="_blank"
                                className="flex-1 bg-white border-2 border-slate-100 hover:border-blue-100 hover:bg-blue-50 text-slate-700 px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                            >
                                <Navigation size={20} className="text-[#FF6B00]" />
                                Ver en Maps
                            </a>
                        </div>
                    </div>

                    {/* Columna del Mapa (7/12) */}
                    <motion.div
                        className="lg:col-span-7 h-[500px] w-full"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Maplibre center={COORDINATES} className="h-full w-full" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

// Subcomponente interno para limpieza
const InfoItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="flex gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
        <div className="bg-white p-3 rounded-xl shadow-sm h-fit">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-slate-900 leading-none mb-1">{title}</h4>
            <p className="text-slate-500 text-sm">{desc}</p>
        </div>
    </div>
);