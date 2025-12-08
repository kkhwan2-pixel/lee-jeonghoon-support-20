"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { scrollTriggerFadeIn, scrollTriggerStagger } from "@/lib/animations";
import { Award, Briefcase, GraduationCap, Users, ChevronDown } from "lucide-react";

export default function Profile() {
    const [isCareerOpen, setIsCareerOpen] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            scrollTriggerFadeIn(sectionRef.current);
            scrollTriggerStagger(".career-item");
        }

        // 3D tilt effect on profile image
        const handleImageMouseMove = (e: MouseEvent) => {
            if (!imageRef.current) return;
            const rect = imageRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (y / rect.height) * 10;
            const rotateY = (x / rect.width) * -10;

            imageRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        };

        const handleImageMouseLeave = () => {
            if (!imageRef.current) return;
            imageRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        };

        // 3D tilt effect on logo
        const handleLogoMouseMove = (e: MouseEvent) => {
            if (!logoRef.current) return;
            const rect = logoRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (y / rect.height) * 15;
            const rotateY = (x / rect.width) * -15;

            logoRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        };

        const handleLogoMouseLeave = () => {
            if (!logoRef.current) return;
            logoRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        };

        const imageElement = imageRef.current;
        const logoElement = logoRef.current;

        if (imageElement) {
            imageElement.addEventListener("mousemove", handleImageMouseMove);
            imageElement.addEventListener("mouseleave", handleImageMouseLeave);
        }
        if (logoElement) {
            logoElement.addEventListener("mousemove", handleLogoMouseMove);
            logoElement.addEventListener("mouseleave", handleLogoMouseLeave);
        }

        return () => {
            if (imageElement) {
                imageElement.removeEventListener("mousemove", handleImageMouseMove);
                imageElement.removeEventListener("mouseleave", handleImageMouseLeave);
            }
            if (logoElement) {
                logoElement.removeEventListener("mousemove", handleLogoMouseMove);
                logoElement.removeEventListener("mouseleave", handleLogoMouseLeave);
            }
        };
    }, []);

    const careerItems = [
        { icon: Briefcase, text: "현) 울산광역시 남구의회 의원" },
        { icon: GraduationCap, text: "신정초 입학, 옥동초 졸업" },
        { icon: GraduationCap, text: "신정중학교 졸업" },
        { icon: GraduationCap, text: "울산고등학교 졸업" },
        { icon: GraduationCap, text: "대구가톨릭대학교 정보통계학과 졸업" },
        { icon: GraduationCap, text: "울산대학교 정책대학원 행정학석사" },
        { icon: Users, text: "전) JCI 남울산청년회의소 22대회장" },
        { icon: Award, text: "전) 울산광역시 제8대 남구의회 전반기의장" },
        { icon: Briefcase, text: "전) 울산광역시 남구의회 복지건설위원장" },
        { icon: Users, text: "전) 국민의힘 울산시당 홍보위원장" },
        { icon: Users, text: "전) 국민의힘 울산시당 청년위원장" },
    ];

    return (
        <section ref={sectionRef} className="relative py-8 md:py-12 bg-transparent">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
                    <span className="text-white">의원</span> <span className="text-ppp-red">소개</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
                    {/* Profile Image Column */}
                    <div className="flex flex-col items-center gap-8">
                        {/* Badge */}
                        <div className="relative w-48 h-16 rounded-xl overflow-hidden shadow-lg">
                            <Image
                                src="/ppp_badge.png"
                                alt="국민의힘"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div
                            ref={imageRef}
                            className="relative w-80 h-80 rounded-2xl overflow-hidden shadow-2xl 
                       transition-transform duration-200 ease-out hover:scale-105"
                            style={{ transformStyle: "preserve-3d" }}
                        >
                            <Image
                                src="/profile.jpg"
                                alt="이정훈 의원"
                                fill
                                className="object-contain"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ppp-red/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Profile Info */}
                    <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            이정훈
                        </h3>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            울산의 아들, 이정훈 – <br />
                            <span className="text-ppp-red font-semibold">주민과 함께 호흡하는 젊은 정치인</span>
                        </p>

                        {/* Career Timeline - Compact Grid with Toggle */}
                        <div className="mt-6">
                            <button
                                onClick={() => setIsCareerOpen(!isCareerOpen)}
                                className="w-full flex items-center justify-between gap-2 text-2xl font-bold text-white mb-4 
                                         bg-gray-900/50 border border-gray-800 p-4 rounded-lg hover:border-ppp-red/50 
                                         transition-all duration-300"
                            >
                                <div className="flex items-center gap-2">
                                    <Award size={24} className="text-ppp-red" />
                                    <span>주요 약력</span>
                                </div>
                                <ChevronDown
                                    size={24}
                                    className={`text-ppp-red transition-transform duration-300 ${isCareerOpen ? 'rotate-180' : ''
                                        }`}
                                />
                            </button>

                            {isCareerOpen && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeIn">
                                    {careerItems.map((item, index) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={index}
                                                className="career-item flex items-center gap-3 bg-gray-900/50 
                               border border-gray-800 p-3 rounded-lg hover:border-ppp-red/50 
                               transition-all duration-300"
                                            >
                                                <Icon size={18} className="text-ppp-red flex-shrink-0" />
                                                <span className="text-sm md:text-base text-gray-200">{item.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
