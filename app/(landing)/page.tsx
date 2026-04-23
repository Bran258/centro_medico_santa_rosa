"use client";

import { useEffect } from "react";
import Hero from "@/feature/landing/components/Hero";
import FeaturesSection from "@/feature/landing/components/FeaturesSection";
import SpecialtyCTA from "@/feature/landing/components/SpecialtyCTA";
import Especialidades from "@/feature/landing/components/Especialidades";

export default function Home() {


    return (
        <>
            <Hero />
            <Especialidades />
            <FeaturesSection />
            <SpecialtyCTA />
        </>
    );
}