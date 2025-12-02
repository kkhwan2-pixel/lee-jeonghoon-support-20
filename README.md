# 이정훈 후원회 랜딩 페이지

울산광역시 남구의회 의원 이정훈의 후원회 공식 랜딩 페이지입니다.

## 🚀 기술 스택

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **GSAP** (애니메이션)
- **Lenis** (부드러운 스크롤)
- **Lucide React** (아이콘)

## 📦 프로젝트 구조

```
후원회페이지2/
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (메타데이터, 폰트)
│   ├── page.tsx            # 메인 페이지 (Lenis 초기화)
│   └── globals.css         # 전역 스타일
├── components/
│   ├── Hero.tsx            # 히어로 섹션
│   ├── ParticleBackground.tsx  # 파티클 배경
│   ├── DonationInfo.tsx    # 후원 안내
│   ├── Profile.tsx         # 프로필
│   ├── SocialMedia.tsx     # 소셜 미디어
│   ├── NewsArticles.tsx    # 언론 보도
│   └── CTA.tsx             # 행동 유도 (CTA)
├── lib/
│   └── animations.ts       # GSAP 애니메이션 유틸리티
├── public/
│   └── profile.jpg         # 프로필 사진
└── tailwind.config.ts      # Tailwind 설정
```

## 🎨 주요 기능

### 1. Hero 섹션
- 인터랙티브 파티클 배경 애니메이션
- 마우스 움직임에 반응하는 파티클
- GSAP를 활용한 텍스트 등장 애니메이션
- "후원하기", "당원가입" CTA 버튼

### 2. 후원 안내 섹션
- 후원계좌 정보 (농협 301-0376-9746-21)
- 클릭하여 계좌번호 복사 기능
- 세제 혜택 안내 (10만원 전액 세액공제 등)

### 3. 프로필 섹션
- 이정훈 의원 프로필 사진
- 3D 틸트 효과 (마우스 움직임 반응)
- 주요 약력 타임라인

### 4. 소셜 미디어 섹션
- YouTube, Facebook, Instagram, Threads, TikTok 링크
- "이정훈의 1분 팩트" 콘텐츠 강조

### 5. 언론 보도 섹션
- 뉴스 기사 카드 레이아웃
- 호버 효과 및 외부 링크

### 6. CTA 섹션
- 국민의힘 홈페이지 바로가기
- 당원가입 유도

## 🎯 디자인 테마

- **다크 모드**: 세련되고 미래지향적인 느낌
- **국민의힘 레드**: #E61E2B (메인 컬러)
- **그라디언트 배경**: 어두운 네이비 → 블랙
- **애니메이션**: 부드럽고 자연스러운 스크롤 트리거 효과

## 📱 반응형 디자인

- 모바일 우선 (Mobile-first) 설계
- 태블릿, 데스크톱 대응
- 터치 인터랙션 최적화

## 🛠️ 설치 및 실행

### 필수 요구사항
- Node.js 18.x 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 프로덕션 빌드

```bash
npm run build
npm start
```

## ⚙️ 커스터마이징

### 소셜 미디어 링크 업데이트
`components/SocialMedia.tsx` 파일에서 `socialPlatforms` 배열의 URL을 실제 링크로 변경하세요.

### 뉴스 기사 업데이트
`components/NewsArticles.tsx` 파일에서 `articles` 배열을 수정하세요.

### 색상 변경
`tailwind.config.ts` 파일의 `theme.extend.colors` 섹션에서 색상을 커스터마이징할 수 있습니다.

### 프로필 사진 교체
`public/profile.jpg` 파일을 새로운 이미지로 교체하세요.

## 📜 라이선스

© 2024 남구의회의원 이정훈 후원회. All rights reserved.

## 💡 개발 참고사항

- **Lenis 스크롤**: 부드러운 스크롤 경험을 위해 Lenis 라이브러리 사용
- **GSAP ScrollTrigger**: 스크롤 기반 애니메이션 구현
- **Next.js Image**: 이미지 최적화를 위해 Next.js Image 컴포넌트 사용
- **TypeScript**: 타입 안정성 및 개발 생산성 향상

## 🔧 트러블슈팅

### 애니메이션이 작동하지 않는 경우
- GSAP와 Lenis가 제대로 설치되었는지 확인
- `npm install gsap lenis lucide-react`

### 이미지가 표시되지 않는 경우
- `public/profile.jpg` 파일이 존재하는지 확인
- Next.js의 이미지 최적화 설정 확인

### 스타일이 적용되지 않는 경우
- Tailwind CSS 설정 확인
- `npm install -D tailwindcss postcss autoprefixer`
