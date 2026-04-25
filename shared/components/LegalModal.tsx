"use client"

import { useEffect, useState } from "react"

type Props = {
    title: string
    content: string
    triggerText: string
}

export default function LegalModal({ title, content, triggerText }: Props) {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }

        if (open) {
            document.addEventListener("keydown", handleKey)
            document.body.style.overflow = "hidden"
        }

        return () => {
            document.removeEventListener("keydown", handleKey)
            document.body.style.overflow = "auto"
        }
    }, [open])

    return (
        <>
            {/* TRIGGER */}
            <button
                onClick={() => setOpen(true)}
                className="cursor-pointer relative inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition group"
            >
                {triggerText}

                {/* ICONO */}
                <span className="text-xs opacity-70 group-hover:translate-x-0.5 transition">
                    →
                </span>

                {/* UNDERLINE ANIMADO */}
                <span className="absolute left-0 -bottom-1 h-[1.5px] w-0 bg-gradient-to-r from-[#FF6B00] to-[#ff9a3c] transition-all duration-300 group-hover:w-full"></span>
            </button>

            {/* MODAL */}
            {open && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md transition"
                    onClick={() => setOpen(false)}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-2xl mx-4 rounded-2xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-gray-100 animate-modalIn"
                    >

                        {/* HEADER */}
                        <div className="flex items-start justify-between px-6 py-5 border-b">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    {title}
                                </h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Información legal del Centro Médico Santa Rosa
                                </p>
                            </div>

                            <button
                                onClick={() => setOpen(false)}
                                className="cursor-pointer w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition active:scale-95"
                                aria-label="Cerrar"
                            >
                                <span className="text-lg">✕</span>
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="px-6 py-6 max-h-[60vh] overflow-y-auto">
                            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                                {content}
                            </p>
                        </div>

                        {/* FOOTER */}
                        <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50 rounded-b-2xl">
                            <span className="text-xs text-gray-500">
                                Última actualización: {new Date().getFullYear()}
                            </span>

                            <button
                                onClick={() => setOpen(false)}
                                className="cursor-pointer px-5 py-2 text-sm font-medium rounded-lg bg-[#0B2545] text-white hover:bg-[#163a63] transition active:scale-95"
                            >
                                Entendido
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    )
}