"use client";

import { useEffect, useRef, useState } from "react";
import { scrollTriggerFadeIn, scrollTriggerStagger } from "@/lib/animations";
import { CheckCircle, Copy, Building2 } from "lucide-react";

export default function DonationInfo() {
    const sectionRef = useRef<HTMLElement>(null);
    const [copied, setCopied] = useState(false);
    const accountNumber = "301-0376-9746-21";

    useEffect(() => {
        if (sectionRef.current) {
            scrollTriggerFadeIn(sectionRef.current);
            scrollTriggerStagger(".benefit-item");
        }
    }, []);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(accountNumber);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <section
            id="donation"
            ref={sectionRef}
            className="relative py-6 md:py-10 bg-transparent"
        >
            <div className="container mx-auto px-4">

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Account Info Card */}
                    <div className="group relative bg-gradient-to-br from-ppp-red/20 to-transparent border border-ppp-red/30 
                        rounded-2xl p-8 hover:shadow-glow transition-all duration-300">
                        <div className="flex items-center gap-3 mb-4">
                            <Building2 size={32} className="text-ppp-red" />
                            <h3 className="text-2xl font-bold text-white">후원계좌</h3>
                        </div>

                        <div className="bg-black/50 rounded-xl p-6 mb-4">
                            <p className="text-gray-400 text-sm mb-2">농협</p>
                            <p className="text-3xl font-bold text-white mb-2 font-mono tracking-wider">
                                {accountNumber}
                            </p>
                            <p className="text-gray-300 text-sm">남구의회의원이정훈후원회</p>
                        </div>

                        <button
                            onClick={copyToClipboard}
                            className="w-full flex items-center justify-center gap-2 bg-ppp-red hover:bg-ppp-red/80 
                       text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 
                       hover:scale-105"
                        >
                            {copied ? (
                                <>
                                    <CheckCircle size={20} />
                                    <span>복사 완료!</span>
                                </>
                            ) : (
                                <>
                                    <Copy size={20} />
                                    <span>계좌번호 복사</span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Tax Benefits */}
                    <div className="bg-gradient-to-br from-gray-900/50 to-transparent border border-gray-700 
                        rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-white mb-6">세제 혜택</h3>

                        <ul className="space-y-5">
                            <li className="benefit-item flex items-start gap-3">
                                <CheckCircle size={20} className="text-ppp-red flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-base md:text-lg font-bold text-white">
                                        10만원까지 <span className="text-ppp-red">전액 세액공제</span>
                                    </h4>
                                </div>
                            </li>

                            <li className="benefit-item flex items-start gap-3">
                                <CheckCircle size={20} className="text-ppp-red flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-base md:text-lg font-bold text-white">
                                        10만원 초과분 <span className="text-ppp-red">15% 세액공제</span>
                                    </h4>
                                </div>
                            </li>

                            <li className="benefit-item flex items-start gap-3">
                                <CheckCircle size={20} className="text-ppp-red flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-base md:text-lg font-bold text-white">
                                        개인 연간 <span className="text-ppp-red">100만원 한도</span>
                                    </h4>
                                </div>
                            </li>
                        </ul>

                        {/* Disclaimer */}
                        <div className="mt-6 pt-4 border-t border-gray-700">
                            <p className="text-xs text-gray-400 text-center">
                                ⚠️ 법인 · 단체 · 사업자 명의 후원불가
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
