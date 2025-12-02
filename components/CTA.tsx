"use client";

import { useEffect, useRef } from "react";
import { scrollTriggerFadeIn } from "@/lib/animations";
import { ExternalLink, UserPlus } from "lucide-react";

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
            className="relative py-20 md:py-32 bg-transparent"
        >
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                    <span className="text-white">함께</span> <span className="text-ppp-red">해요</span>
                </h2>

                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-xl text-gray-300 mb-8">
                        이정훈과 함께 새로운 울산 남구를 만들어가요.
                    </p>
                </div>

                {/* Footer */}
                <div className="mt-16 text-center">
                    <p className="text-gray-500 text-sm">
                        © 2025 남구의회의원 이정훈 후원회. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
}
