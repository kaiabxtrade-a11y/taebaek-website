# 태백산업기계 웹사이트 빠른 시작 가이드

## 🚀 빠른 시작

### 1단계: 프로젝트 클론 (이미 완료)

```bash
git clone https://github.com/kaiabxtrade-a11y/taebaek-landing.git
cd taebaek-landing
```

### 2단계: 의존성 설치 (이미 완료)

```bash
pnpm install
```

### 3단계: 환경 변수 설정

`.env` 파일이 이미 생성되어 있습니다. 필요한 값들을 설정하세요:

#### 필수 설정 (Google Sheets 연동)

```env
VITE_GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=base64-encoded-service-account-key
```

#### 선택적 설정

```env
# 데이터베이스 (필요시)
DATABASE_URL=mysql://user:password@host:port/database

# JWT 인증 (필요시)
JWT_SECRET=your-secret-key-here

# OAuth (필요시)
OAUTH_SERVER_URL=
OWNER_OPEN_ID=
VITE_OAUTH_PORTAL_URL=
VITE_APP_ID=
```

### 4단계: 개발 서버 실행

```bash
pnpm dev
```

서버가 http://localhost:3000 에서 실행됩니다.

---

## 📋 현재 상태

✅ GitHub 저장소 클론 완료  
✅ 의존성 설치 완료  
✅ 환경 변수 파일 생성 완료  
✅ 개발 서버 실행 확인 완료  
✅ 웹사이트 정상 작동 확인 완료

---

## 🔧 주요 명령어

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start

# 타입 체크
pnpm check

# 코드 포맷팅
pnpm format

# 테스트 실행
pnpm test

# 데이터베이스 마이그레이션
pnpm db:push
```

---

## 📁 프로젝트 구조

```
taebaek-landing/
├── client/              # 프론트엔드
│   ├── src/
│   │   ├── pages/      # 페이지 (Home.tsx 등)
│   │   ├── components/ # UI 컴포넌트
│   │   ├── hooks/      # 커스텀 훅
│   │   └── data/       # 제품 데이터
│   └── public/         # 정적 파일
├── server/             # 백엔드
│   ├── _core/          # 서버 핵심 로직
│   ├── googleSheets.ts # Google Sheets 연동
│   └── db.ts           # 데이터베이스
├── shared/             # 공유 코드
└── drizzle/            # DB 마이그레이션
```

---

## 🎨 주요 기능

### 1. 제품 카탈로그
- 로터리 포장 시스템
- 수직 포장 시스템
- 수평 포장 시스템

### 2. 견적 문의 시스템
- 상세 사양 선택 폼
- Google Sheets 자동 저장
- 실시간 문의 제출

### 3. 반응형 디자인
- 모바일/태블릿/데스크톱 최적화
- 모던하고 깔끔한 UI/UX

---

## 🔐 Google Sheets 연동 설정

견적 문의 기능을 사용하려면 Google Sheets API 설정이 필요합니다:

1. Google Cloud Console에서 프로젝트 생성
2. Google Sheets API 활성화
3. 서비스 계정 생성 및 키 다운로드
4. 서비스 계정 키를 Base64로 인코딩
5. `.env` 파일에 설정

```bash
# 서비스 계정 키 Base64 인코딩 예시
base64 -i service-account.json
```

---

## 🌐 배포

### Vercel 배포 (권장)

1. GitHub 저장소를 Vercel에 연결
2. 환경 변수 설정
3. 자동 배포

### Docker 배포

```bash
# 빌드
pnpm build

# 실행
pnpm start
```

---

## 📞 문제 해결

### OAuth 관련 경고

개발 환경에서 다음과 같은 경고가 표시될 수 있습니다:

```
[OAuth] ERROR: OAUTH_SERVER_URL is not configured!
```

이는 정상입니다. OAuth 기능을 사용하지 않는 경우 무시해도 됩니다.

### 포트 충돌

포트 3000이 이미 사용 중인 경우:

```bash
PORT=3001 pnpm dev
```

---

## 📚 추가 문서

- `PROJECT_INFO.md` - 상세한 프로젝트 정보
- `WEBSITE_CONTENT.md` - 웹사이트 콘텐츠 정리
- `design_analysis.md` - 디자인 분석 및 리뉴얼 계획
- `ideas.md` - 프로젝트 아이디어
- `todo.md` - 할 일 목록

---

## ✨ 다음 단계

1. Google Sheets API 설정 (견적 문의 기능 활성화)
2. 환경 변수 설정 완료
3. 프로덕션 배포 준비
4. 도메인 연결

---

**프로젝트 위치:** `/home/ubuntu/taebaek-landing`  
**개발 서버:** http://localhost:3000  
**공개 URL:** https://3000-i8twiyf6ez858u86fo4rw-40449f4f.sg1.manus.computer
