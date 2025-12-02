"use client";

import { useEffect } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Profile from "@/components/Profile";
import Hero from "@/components/Hero";
import DonationInfo from "@/components/DonationInfo";
import SocialMedia from "@/components/SocialMedia";
import CTA from "@/components/CTA";

export default function Home() {
    useEffect(() => {
        // Initialize Lenis smooth scroll
        (async () => {
            const Lenis = (await import("lenis")).default;
            const lenis = new Lenis({
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
            });

            function raf(time: number) {
                lenis.raf(time);
                requestAnimationFrame(raf);
            }

            requestAnimationFrame(raf);

            // Integrate with GSAP ScrollTrigger
            const { ScrollTrigger } = await import("gsap/ScrollTrigger");
            lenis.on("scroll", ScrollTrigger.update);
        })();
    }, []);

    return (
        <main className="relative">
            <ParticleBackground />
            <Hero />
            <DonationInfo />
            <Profile />
            <SocialMedia />
            <CTA />
        </main>
    );
}
