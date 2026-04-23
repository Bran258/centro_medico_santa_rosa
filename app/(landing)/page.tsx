"use client";

import { useEffect } from "react";
import Hero from "@/feature/landing/components/Hero";
import Insurances from "@/feature/landing/components/Insurances";
import Doctors from "@/feature/landing/components/Doctors";
import FeaturesSection from "@/feature/landing/components/FeaturesSection";
import SpecialtyCTA from "@/feature/landing/components/SpecialtyCTA";
import Especialidades from "@/feature/landing/components/Especialidades";
import LaboratorySection from "@/feature/landing/components/LaboratorySection";

export default function Home() {


    return (
        <>
            <Hero />
            <Insurances />
            <Especialidades />
            <Doctors />
            <LaboratorySection />
            <FeaturesSection />
            <SpecialtyCTA />
        </>
    );
}