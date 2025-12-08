"use client";

import { useEffect, useRef } from "react";
import { scrollTriggerStagger } from "@/lib/animations";
import { Youtube, Facebook, Instagram } from "lucide-react";

// Custom Threads Icon
const ThreadsIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.186 3.077c-2.18.208-4.035 1.127-5.417 2.663-1.134 1.26-1.85 2.818-2.043 4.453-.037.315-.037.995 0 1.31.193 1.635.909 3.193 2.043 4.453 1.135 1.26 2.642 2.043 4.453 2.237.315.037.995.037 1.31 0 1.811-.194 3.318-.977 4.453-2.237 1.134-1.26 1.85-2.818 2.043-4.453.037-.315.037-.995 0-1.31-.193-1.635-.909-3.193-2.043-4.453-1.382-1.536-3.237-2.455-5.417-2.663-.359-.034-.978-.034-1.382 0zm3.685 8.424c-.065 1.462-.926 2.714-2.327 3.38-.466.222-.88.333-1.42.381-.188.017-.692.017-.88 0-1.462-.134-2.714-.926-3.38-2.137-.222-.404-.333-.818-.381-1.42-.017-.188-.017-.692 0-.88.134-1.462.926-2.714 2.327-3.38.466-.222.88-.333 1.42-.381.188-.017.692-.017.88 0 1.462.134 2.714.926 3.38 2.327.222.466.333.88.381 1.42.017.188.017.502 0 .69z" />
    </svg>
);

// Custom TikTok Icon
const TikTokIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0011.14-4.02v-6.95a8.16 8.16 0 004.65 1.46v-3.4a4.84 4.84 0 01-1.2-.5z" />
    </svg>
);

export default function SocialMedia() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            scrollTriggerStagger(".social-icon");
        }
    }, []);

    const socialPlatforms = [
        {
            name: "YouTube",
            icon: Youtube,
            url: "https://www.youtube.com/channel/UCh_mnYRrR6GY-AGxopfsWPA",
            color: "#FF0000",
        },
        {
            name: "Facebook",
            icon: Facebook,
            url: "https://www.facebook.com/multi815",
            color: "#1877F2",
        },
        {
            name: "Instagram",
            icon: Instagram,
            url: "https://www.instagram.com/leejeonghoon1004/",
            color: "#E4405F",
        },
        {
            name: "Threads",
            icon: ThreadsIcon,
            url: "https://www.threads.com/@leejeonghoon1004",
            color: "#000000",
        },
        {
            name: "TikTok",
            icon: TikTokIcon,
            url: "https://www.tiktok.com/@leejeonghoon1004",
            color: "#000000",
        },
    ];

    return (
        <section ref={sectionRef} className="relative py-8 md:py-12 bg-transparent">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-3">
                    <span className="text-ppp-red">이정훈</span><span className="text-white">과 소셜에서 만나요</span>
                </h2>
                <p className="text-base md:text-xl text-gray-400 text-center mb-8">
                    다양한 소셜 미디어에서 소통합니다
                </p>

                {/* Social Icons Grid */}
                <div className="flex flex-wrap justify-center gap-6 mb-10 max-w-3xl mx-auto">
                    {socialPlatforms.map((platform, index) => {
                        const Icon = platform.icon;
                        return (
                            <a
                                key={index}
                                href={platform.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon group relative w-20 h-20 flex items-center justify-center 
                         bg-gray-800 rounded-full border-2 border-gray-700 hover:border-ppp-red 
                         hover:bg-ppp-red transition-all duration-300 hover:scale-110 hover:shadow-glow"
                                title={platform.name}
                            >
                                <Icon size={36} className="text-white" strokeWidth={2} />
                                <span className="absolute -bottom-8 text-sm text-gray-400 group-hover:text-ppp-red 
                               transition-colors duration-300">
                                    {platform.name}
                                </span>
                            </a>
                        );
                    })}
                </div>

                {/* 1분팩트 Feature Section */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-ppp-red/20 to-transparent border border-ppp-red/40 
                        rounded-2xl p-8 md:p-12 hover:shadow-glow-lg transition-all duration-300">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="flex-1">
                                <div className="inline-block bg-ppp-red text-white px-4 py-2 rounded-full text-sm 
                              font-bold mb-4">
                                    추천 콘텐츠
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                    이정훈의 <span className="text-ppp-red">1분 팩트</span>
                                </h3>
                                <p className="text-gray-300 text-lg mb-6">
                                    복잡한 정치 이슈를 1분 안에 쉽고 명확하게 전달하는 시리즈입니다.
                                    유튜브와 SNS에서 만나보세요!
                                </p>
                                <a
                                    href="https://www.youtube.com/channel/UCh_mnYRrR6GY-AGxopfsWPA"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-ppp-red hover:bg-ppp-red/80 
                           text-white font-bold px-8 py-3 rounded-full transition-all duration-300 
                           hover:scale-105 hover:shadow-glow"
                                >
                                    <Youtube size={24} />
                                    <span>1분 팩트 보러가기</span>
                                </a>
                            </div>

                            {/* Video Thumbnail */}
                            <div className="w-full md:w-64 h-48 rounded-xl overflow-hidden relative 
                            group cursor-pointer hover:scale-105 transition-transform duration-300">
                                <img
                                    src="/fact_thumbnail.jpg"
                                    alt="1분 팩트 썸네일"
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors duration-300">
                                    <Youtube size={64} className="text-white opacity-90 group-hover:scale-110 
                                               transition-transform duration-300 drop-shadow-lg" />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent 
                              p-4">
                                    <p className="text-white font-bold text-sm">최신 1분 팩트 시청하기</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
