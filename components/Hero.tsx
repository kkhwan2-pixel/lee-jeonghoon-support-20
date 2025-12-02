import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

export default function Hero() {
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subheadlineRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Headline animation
            if (headlineRef.current) {
                gsap.from(headlineRef.current, {
                    y: 100,
                    opacity: 0,
                    duration: 1.2,
                    ease: "power4.out",
                    delay: 0.3,
                    clearProps: "all",
                });
            }

            // Subheadline animation
            if (subheadlineRef.current) {
                gsap.from(subheadlineRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    delay: 0.7,
                    clearProps: "all",
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="relative pt-40 pb-10 flex items-center justify-center overflow-hidden">
            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                {/* Main Headline */}
                <h1
                    ref={headlineRef}
                    className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
                >
                    <span className="text-white">이정훈과 함께하는</span>
                    <br />
                    <span className="text-ppp-red drop-shadow-glow">새로운 울산 남구</span>
                </h1>

                {/* Subheadline */}
                <p
                    ref={subheadlineRef}
                    className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 font-light"
                >
                    시민과 함께 성장하는 정치, <span className="text-white font-medium">정직한 의정활동</span>
                </p>

            </div>
        </section>
    );
}
