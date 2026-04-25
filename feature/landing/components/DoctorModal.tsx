"use client";

import { useEffect } from "react";
import { X, Star } from "lucide-react";
import { Doctor } from "../data/data_doctores";
import { useBooking } from "../context/BookingContext";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
    open: boolean;
    onClose: () => void;
    doctors: Doctor[];
};

export default function DoctorModal({ open, onClose, doctors }: Props) {
    const { openModal } = useBooking();

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        if (open) {
            document.addEventListener("keydown", handleKey);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "auto";
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: 40, scale: 0.96, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        exit={{ y: 40, scale: 0.96, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative bg-white w-full max-w-5xl mx-4 rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* HEADER */}
                        <div className="relative px-6 py-5 border-b bg-gradient-to-r from-[#0B2545] to-[#163a63]">
                            <div className="pr-10">
                                <h2 className="text-xl font-bold text-white">
                                    Equipo médico disponible
                                </h2>
                                <p className="text-sm text-white/70 mt-1">
                                    Atención sujeta a disponibilidad por turnos
                                </p>
                            </div>

                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* LISTA */}
                        <div className="p-6 grid md:grid-cols-2 gap-5 max-h-[65vh] overflow-y-auto">
                            {doctors.map((doc) => (
                                <div
                                    key={doc.id}
                                    className="group flex gap-4 p-4 rounded-2xl border border-gray-100 hover:border-[#FF6B00]/40 hover:shadow-md transition-all duration-300"
                                >
                                    {/* Imagen */}
                                    <div className="relative">
                                        <img
                                            src={doc.img}
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-xl object-cover"
                                        />
                                        <div className="absolute inset-0 rounded-xl bg-[#FF6B00]/0 group-hover:bg-[#FF6B00]/10 transition" />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900 leading-tight">
                                            {doc.name}
                                        </h3>

                                        <p className="text-[#FF6B00] text-xs uppercase tracking-widest font-semibold">
                                            {doc.specialty}
                                        </p>

                                        {/* Rating */}
                                        <div className="flex items-center gap-1 mt-1">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`w-3 h-3 ${i < Math.round(doc.rating)
                                                            ? "text-yellow-400 fill-yellow-400"
                                                            : "text-gray-300"
                                                        }`}
                                                />
                                            ))}
                                            <span className="text-xs text-gray-400 ml-1">
                                                {doc.rating}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* FOOTER */}
                        <div className="px-6 py-5 border-t bg-gray-50">
                            <button
                                onClick={() => {
                                    onClose();
                                    openModal();
                                }}
                                className="w-full py-4 rounded-xl bg-[#0B2545] text-white font-bold tracking-wide hover:bg-[#163a63] transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                                Solicitar cita ahora
                            </button>

                            <p className="text-xs text-gray-500 text-center mt-3">
                                Se asignará el especialista disponible al momento de la atención.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}