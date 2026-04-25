"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import Link from "next/dist/client/link";
import { useRef } from "react";
import { useBooking } from "../context/BookingContext";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const fadeInSlideUp: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Hero() {
  const heroRef = useRef(null);
  const { openModal } = useBooking();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section ref={heroRef} id="inicio" className="relative min-h-[90vh] bg-gradient-to-r from-[#eef6fc] to-[#f4f9fd] overflow-hidden flex items-center">

      {/* Background SVG Decorators */}
      {/* Top Left Light Blue */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-sky-200/30 z-0" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}></div>
      {/* Bottom Left Light Blue (Subtle) */}
      <div className="absolute bottom-0 left-0 w-[200px] h-[400px] bg-sky-200/20 z-0" style={{ clipPath: 'polygon(0 50%, 100% 100%, 0 100%)' }}></div>

      {/* Top Right Dark Blue */}
      <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-[#0B2545]/60 backdrop-blur-sm z-20" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
      {/* Bottom Right Dark Blue */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[#0B2545]/70 backdrop-blur-sm z-20" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)' }}></div>
      {/* Bottom Right Light Blue Overlay */}
      <div className="absolute bottom-0 right-[100px] w-[200px] h-[200px] bg-sky-300/30 backdrop-blur-sm z-20" style={{ clipPath: 'polygon(100% 100%, 100% 0, 0 100%)' }}></div>

      {/* Right Side Image Area */}
      <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full z-0 overflow-hidden">
        {/* Gradients for blending */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef6fc] via-[#eef6fc]/50 to-transparent lg:hidden z-10" />
        <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-[#eef6fc] via-[#eef6fc]/80 to-transparent z-10 hidden lg:block" />

        <motion.img
          style={{ y: yImage, scale: scaleImage }}
          src="/hero-doctors.png"
          alt="Clínica Médica Santa Rosa"
          className="w-full h-full object-cover object-[70%_top] lg:object-[80%_center]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-30 grid lg:grid-cols-2">
        <motion.div
          style={{ y: yText }}
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="space-y-6 pt-32 pb-24"
        >
          <motion.h1 variants={fadeInSlideUp} className="text-3xl md:text-4xl lg:text-[2.5rem] font-black text-[#0B2545] leading-[1.1] tracking-tight">
            EN CENTRO MEDICO SANTA ROSA, <br />
            TU SALUD, <br />
            ES NUESTRA <br />
            PRIORIDAD
          </motion.h1>

          <motion.p variants={fadeInSlideUp} className="text-xl lg:text-[1.35rem] text-[#1a4b7c] max-w-[480px] font-semibold leading-relaxed border-l-4 border-[#FF6B00] pl-5">
            Atención Médica Integral con Excelencia y Calidez Humana
          </motion.p>

          <motion.div variants={fadeInSlideUp} className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                onClick={openModal}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#FF6B00] text-white px-8 py-4 rounded-md font-bold tracking-wide hover:bg-[#e66000] transition-colors shadow-lg shadow-orange-500/30 uppercase text-sm"
              >
                SOLICITAR ATENCIÓN
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/servicios"
                  className="inline-block bg-white text-[#0B2545] border-2 border-[#0B2545] px-8 py-3.5 rounded-md font-bold tracking-wide hover:bg-[#0B2545] hover:text-white transition-colors uppercase text-sm"
                >
                  CONOCE NUESTROS SERVICIOS
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}