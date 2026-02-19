# 태백산업기계 웹사이트 프로젝트

## 프로젝트 개요

태백산업기계의 랜딩 페이지 웹사이트 프로젝트입니다. 중국 설비 도입의 리스크를 제거하고 안전한 산업기계 인프라를 제공하는 회사의 온라인 플랫폼입니다.

## 기술 스택

### Frontend
- **React 19.2.1** - UI 라이브러리
- **TypeScript 5.9.3** - 타입 안전성
- **Vite 7.1.9** - 빌드 도구 및 개발 서버
- **TailwindCSS 4.1.14** - 스타일링
- **Wouter 3.7.1** - 라우팅
- **Framer Motion 12.23.22** - 애니메이션
- **Radix UI** - 접근성 높은 UI 컴포넌트
- **Lucide React** - 아이콘

### Backend
- **Express 4.21.2** - 웹 서버
- **tRPC 11.10.0** - 타입 안전한 API
- **Drizzle ORM 0.44.7** - 데이터베이스 ORM
- **MySQL2 3.17.0** - 데이터베이스
- **Jose 6.1.0** - JWT 인증

### 기타
- **Google Sheets API** - 문의 데이터 저장
- **Nodemailer** - 이메일 전송
- **AWS S3** - 파일 저장

## 프로젝트 구조

```
taebaek-landing/
├── client/              # 프론트엔드 코드
│   ├── src/
│   │   ├── pages/      # 페이지 컴포넌트
│   │   ├── components/ # 재사용 가능한 컴포넌트
│   │   ├── hooks/      # 커스텀 훅
│   │   ├── lib/        # 유틸리티 및 라이브러리
│   │   └── data/       # 정적 데이터
│   └── public/         # 정적 파일
├── server/             # 백엔드 코드
│   ├── _core/          # 핵심 서버 로직
│   └── db.ts           # 데이터베이스 설정
├── shared/             # 공유 코드
└── drizzle/            # 데이터베이스 마이그레이션

```

## 설치 및 실행

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 변수들을 설정하세요:

```env
# Database Configuration
DATABASE_URL=mysql://user:password@host:port/database

# JWT Secret for Cookie Authentication
JWT_SECRET=your-secret-key-here

# OAuth Configuration (선택사항)
OAUTH_SERVER_URL=
OWNER_OPEN_ID=
VITE_OAUTH_PORTAL_URL=

# Manus App ID (선택사항)
VITE_APP_ID=

# Google Sheets Integration
VITE_GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=base64-encoded-service-account-key

# Server Port
PORT=3000

# Node Environment
NODE_ENV=development
```

### 3. 개발 서버 실행

```bash
pnpm dev
```

서버가 http://localhost:3000 에서 실행됩니다.

### 4. 프로덕션 빌드

```bash
pnpm build
pnpm start
```

## 주요 기능

### 1. 제품 카탈로그
- 로터리 포장 시스템
- 수직 포장 시스템
- 수평 포장 시스템
- 기타 산업 기계

### 2. 견적 문의 시스템
- 상세한 사양 선택 폼
- Google Sheets 연동으로 자동 데이터 저장
- 실시간 문의 제출

### 3. 반응형 디자인
- 모바일, 태블릿, 데스크톱 최적화
- 모던하고 깔끔한 UI/UX

## 디자인 컨셉

**"Smart Industrial Trust"**

- **폰트**: Noto Sans KR (Bold/Black 헤드라인, 좁은 자간)
- **컬러**: 
  - Primary: Midnight Blue (신뢰감)
  - Secondary: Vibrant Orange (포인트)
  - Background: Dark/White 대비
- **레이아웃**: 
  - 풀스크린 Hero Section
  - 넓은 여백의 시원한 레이아웃
  - 매거진 스타일 이미지 배치

## 개발 스크립트

```bash
# 개발 서버 실행
pnpm dev

# 타입 체크
pnpm check

# 코드 포맷팅
pnpm format

# 테스트 실행
pnpm test

# 데이터베이스 마이그레이션
pnpm db:push
```

## 배포

프로덕션 환경에서는:

1. 환경 변수를 프로덕션 값으로 설정
2. `pnpm build`로 빌드
3. `pnpm start`로 서버 실행
4. 또는 Docker 컨테이너로 배포

## 문의

프로젝트 관련 문의사항은 태백산업기계로 연락 주시기 바랍니다.
