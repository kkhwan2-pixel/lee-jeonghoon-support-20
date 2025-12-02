import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
    subsets: ["latin"],
    weight: ["300", "400", "500", "700", "900"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "이정훈과 함께하는 새로운 울산 | 남구의회의원 이정훈 후원회",
    description: "시민과 함께 성장하는 정치, 정직한 의정활동. 울산광역시 남구의회 의원 이정훈의 후원회 공식 페이지입니다.",
    keywords: ["이정훈", "울산", "남구", "국민의힘", "의원", "후원회", "정치"],
    openGraph: {
        title: "이정훈과 함께하는 새로운 울산",
        description: "시민과 함께 성장하는 정치, 정직한 의정활동",
        type: "website",
        locale: "ko_KR",
    },
    themeColor: "#E61E2B",
    viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ko" className="lenis">
            <body className={notoSansKr.className}>{children}</body>
        </html>
    );
}
