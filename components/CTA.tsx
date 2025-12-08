"use client";

import { useEffect, useRef } from "react";
import { scrollTriggerFadeIn } from "@/lib/animations";

export default function CTA() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            scrollTriggerFadeIn(sectionRef.current);
        }
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-12 md:py-20 bg-transparent"
        >
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-6xl font-black mb-6">
                        <span className="text-white">남구민을 힘나게!</span>
                        <br />
                        <span className="text-ppp-red">일하는 이정훈</span>
                    </h2>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center">
                    <p className="text-gray-500 text-sm">
                        © 2025 남구의회의원 이정훈 후원회. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}
