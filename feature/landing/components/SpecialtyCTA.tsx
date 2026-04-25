import React from 'react';
import Link from 'next/link';

const SpecialtyCTA = () => {
    return (
        <div className="w-full max-w-7xl mx-auto px-6 mb-20 pt-10">
            {/* Contenedor con degradado y bordes muy redondeados */}
            <div className="w-full bg-gradient-to-r from-[#B35E26] to-[#D98A41] rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg shadow-orange-100">

                {/* Texto informativo */}
                <div className="space-y-3 text-center md:text-left">
                    <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        ¿No encuentras tu especialidad?
                    </h2>
                    <p className="text-white/80 text-sm md:text-base max-w-lg font-medium">
                        Ver nuestros servicios disponibles o contáctanos para más información sobre nuestras especialidades médicas.
                    </p>
                </div>
                <Link
                    href="/servicios"
                    className="bg-white text-slate-800 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap"
                >
                    ver servicios disponibles
                </Link>
            </div>
        </div>
    );
};

export default SpecialtyCTA;