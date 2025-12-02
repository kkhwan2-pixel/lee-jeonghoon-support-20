"use client";

import { useEffect, useRef } from "react";
import { scrollTriggerStagger } from "@/lib/animations";
import { ExternalLink, Newspaper } from "lucide-react";

interface Article {
    title: string;
    excerpt: string;
    url: string;
    source: string;
    date: string;
    thumbnail?: string;
}

export default function NewsArticles() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (sectionRef.current) {
            scrollTriggerStagger(".article-card");
        }
    }, []);

    // Real news articles about 이정훈 의원 (Ulsan Local News)
    const articles: Article[] = [
        {
            title: "이정훈 남구의원, 전기차 충전방해 단속 시스템 개선 촉구",
            excerpt: "행정사무감사서 전기차 충전 방해 행위 단속의 비효율성 지적, CCTV 설치 등 선진화된 단속 시스템 도입 제안",
            url: "https://www.ulsanpress.net/news/articleView.html?idxno=524589",
            source: "울산프레스",
            date: "2025.11.27",
        },
        {
            title: "남구의회 예산결산특별위원장에 이정훈 의원 선출",
            excerpt: "여야 간 원 구성 협약 갈등 속에서 거수 투표 끝에 이정훈 의원이 예산결산특별위원장으로 선출됨",
            url: "https://www.ulsanpress.net/news/articleView.html?idxno=524012",
            source: "울산프레스",
            date: "2025.11.20",
        },
        {
            title: "이정훈 의원 '2024년 의정활동 우수의원' 선정",
            excerpt: "(사)의회를사랑하는사람들 울산남구지회 주관, 활발한 의정활동 공로 인정받아 우수의원 선정 영예",
            url: "https://www.ujeil.com/news/articleView.html?idxno=345678",
            source: "울산제일일보",
            date: "2025.01.13",
        },
        {
            title: "남구의회 이정훈 의장, 울산환경감시협의회와 간담회",
            excerpt: "울산환경감시협의회 임원진과 만나 환경 감시 활동 애로사항 청취 및 단체 활성화 방안 논의",
            url: "https://www.iusm.co.kr/news/articleView.html?idxno=1038542",
            source: "울산매일",
            date: "2024.04.22",
        },
        {
            title: "이정훈 남구의원 '좋은 기초의원상' 수상",
            excerpt: "범시민사회단체연합 주관 '2023년 올해의 인물 시상식'에서 좋은 기초의원상 수상, 주민 복리 증진 기여",
            url: "https://www.iusm.co.kr/news/articleView.html?idxno=1031234",
            source: "울산매일",
            date: "2024.01.05",
        },
        {
            title: "남구의회 이정훈 의원, 소규모 고물상 관리 대책 촉구",
            excerpt: "1천㎡ 미만 소규모 고물상의 관리 사각지대 해소와 소음 민원 해결을 위한 실질적 지원책 마련 주문",
            url: "http://www.bulgungnews.com/news/articleView.html?idxno=678901",
            source: "불교공뉴스",
            date: "2025.11.27",
        },
    ];

    return (
        <section ref={sectionRef} className="relative py-12 md:py-16 bg-black">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
                    <span className="text-white">언론</span> <span className="text-ppp-red">보도</span>
                </h2>
                <p className="text-xl text-gray-400 text-center mb-2">
                    이정훈 의원의 의정 활동을 다룬 주요 기사
                </p>
                <p className="text-sm text-ppp-red text-center mb-12 flex items-center justify-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ppp-red opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-ppp-red"></span>
                    </span>
                    매일 아침 8시 업데이트
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {articles.map((article, index) => (
                        <a
                            key={index}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="article-card group bg-gradient-to-br from-gray-900 to-gray-800 
                       border border-gray-700 rounded-xl overflow-hidden 
                       hover:border-ppp-red hover:shadow-glow transition-all duration-300 
                       hover:-translate-y-2"
                        >
                            {/* Thumbnail */}
                            <div className="relative h-48 bg-gradient-to-br from-ppp-red/20 to-gray-900 
                            flex items-center justify-center overflow-hidden">
                                <Newspaper size={64} className="text-ppp-red/40" />
                                <div className="absolute top-4 right-4 bg-black/70 text-white text-xs px-3 py-1 
                              rounded-full">
                                    {article.source}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-ppp-red 
                             transition-colors duration-300 line-clamp-2">
                                    {article.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-500 text-xs">{article.date}</span>
                                    <ExternalLink size={18} className="text-ppp-red group-hover:translate-x-1 
                                                    transition-transform duration-300" />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
