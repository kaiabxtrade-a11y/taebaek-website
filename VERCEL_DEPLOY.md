# Vercel 빠른 배포 가이드 (5분 완성)

## 🚀 가장 빠르고 쉬운 배포 방법

Vercel은 무료이며, 클릭 몇 번으로 영구적인 웹사이트를 만들 수 있습니다.

---

## 📋 배포 전 체크리스트

- [x] GitHub 저장소 준비 완료
- [x] 프로덕션 빌드 설정 완료
- [ ] Vercel 계정 (GitHub 계정으로 가입)
- [ ] Google Sheets API 설정 (견적 문의 기능용)

---

## 🎯 단계별 가이드

### 1단계: Vercel 계정 생성 (1분)

1. https://vercel.com 방문
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 선택
4. GitHub 계정으로 로그인 및 권한 승인

### 2단계: 프로젝트 임포트 (1분)

1. Vercel 대시보드에서 **"Add New..."** → **"Project"** 클릭
2. **"Import Git Repository"** 섹션에서 검색창에 `taebaek-landing` 입력
3. `kaiabxtrade-a11y/taebaek-landing` 저장소 찾기
4. **"Import"** 버튼 클릭

### 3단계: 프로젝트 설정 (2분)

#### 기본 설정 (자동 감지됨)
- **Framework Preset:** Vite
- **Build Command:** `pnpm build`
- **Output Directory:** `dist`
- **Install Command:** `pnpm install`

#### 환경 변수 설정
**"Environment Variables"** 섹션에서 다음 변수들을 추가:

**필수 환경 변수:**
```
NODE_ENV = production
PORT = 3000
JWT_SECRET = [랜덤 문자열 생성 - 예: random-secret-key-12345]
```

**Google Sheets 연동 (견적 문의 기능):**
```
VITE_GOOGLE_SHEET_ID = [Google Sheets 문서 ID]
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64 = [Base64로 인코딩된 서비스 계정 키]
```

**선택사항 (OAuth 사용시):**
```
OAUTH_SERVER_URL = [OAuth 서버 URL]
VITE_OAUTH_PORTAL_URL = [OAuth 포털 URL]
VITE_APP_ID = [앱 ID]
OWNER_OPEN_ID = [관리자 OpenID]
```

### 4단계: 배포 (1분)

1. **"Deploy"** 버튼 클릭
2. 빌드 진행 상황 확인 (약 1-2분 소요)
3. 배포 완료! 🎉

---

## 🌐 배포 완료 후

### 웹사이트 URL 확인

배포가 완료되면 다음과 같은 URL이 제공됩니다:
```
https://taebaek-landing.vercel.app
```

또는 자동 생성된 URL:
```
https://taebaek-landing-[random].vercel.app
```

### 커스텀 도메인 연결 (선택사항)

1. Vercel 프로젝트 대시보드 → **"Settings"** → **"Domains"**
2. 도메인 입력 (예: `www.taebaek.com`)
3. DNS 레코드 설정 (Vercel이 자동으로 안내)
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. DNS 전파 대기 (최대 48시간, 보통 몇 분)

---

## 🔧 Google Sheets API 설정

견적 문의 기능을 활성화하려면 Google Sheets API 설정이 필요합니다.

### 빠른 설정 가이드

#### 1. Google Cloud Console 설정

1. https://console.cloud.google.com 방문
2. 새 프로젝트 생성: **"프로젝트 선택"** → **"새 프로젝트"**
   - 프로젝트 이름: `taebaek-landing`
3. **"API 및 서비스"** → **"라이브러리"**
4. **"Google Sheets API"** 검색 → **"사용 설정"** 클릭

#### 2. 서비스 계정 생성

1. **"API 및 서비스"** → **"사용자 인증 정보"**
2. **"사용자 인증 정보 만들기"** → **"서비스 계정"**
3. 서비스 계정 세부정보:
   - 이름: `taebaek-sheets`
   - ID: 자동 생성됨
   - **"만들고 계속하기"** 클릭
4. 역할 선택: **"편집자"** → **"완료"**
5. 생성된 서비스 계정 클릭
6. **"키"** 탭 → **"키 추가"** → **"새 키 만들기"**
7. 키 유형: **"JSON"** 선택 → **"만들기"**
8. JSON 파일 다운로드 (예: `service-account.json`)

#### 3. Google Sheets 준비

1. Google Sheets에서 새 문서 생성 또는 기존 문서 열기
2. 문서 URL에서 ID 복사:
   ```
   https://docs.google.com/spreadsheets/d/[이 부분이 ID]/edit
   ```
3. **"공유"** 버튼 클릭
4. 서비스 계정 이메일 추가:
   - 형식: `taebaek-sheets@[프로젝트-id].iam.gserviceaccount.com`
   - 권한: **"편집자"**
5. **"완료"** 클릭

#### 4. 환경 변수 생성

**Sheets ID 복사:**
```
VITE_GOOGLE_SHEET_ID=1abc...xyz
```

**서비스 계정 키를 Base64로 인코딩:**

**Mac/Linux:**
```bash
base64 -i service-account.json
```

**Windows (PowerShell):**
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("service-account.json"))
```

**온라인 도구:**
- https://www.base64encode.org
- JSON 파일 내용 전체를 복사하여 인코딩

생성된 Base64 문자열을 환경 변수에 설정:
```
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=[Base64 문자열]
```

#### 5. Vercel에 환경 변수 추가

1. Vercel 프로젝트 대시보드 → **"Settings"** → **"Environment Variables"**
2. 위에서 생성한 두 환경 변수 추가:
   - `VITE_GOOGLE_SHEET_ID`
   - `GOOGLE_SERVICE_ACCOUNT_KEY_BASE64`
3. **"Save"** 클릭
4. **"Deployments"** 탭 → 최신 배포 → **"Redeploy"** (환경 변수 적용)

---

## ✅ 배포 확인

### 웹사이트 작동 확인

1. 배포된 URL 방문
2. 페이지가 정상적으로 로드되는지 확인
3. 제품 섹션 스크롤 확인
4. 견적 문의 폼 테스트:
   - 폼 작성
   - "무료 견적 신청하기" 클릭
   - 성공 메시지 확인
   - Google Sheets에 데이터 저장 확인

### 문제 해결

**빌드 실패:**
- Vercel 대시보드 → **"Deployments"** → 실패한 배포 클릭 → 로그 확인

**환경 변수 오류:**
- 모든 필수 환경 변수가 설정되었는지 확인
- 환경 변수 값에 공백이나 줄바꿈이 없는지 확인

**Google Sheets 연동 실패:**
- 서비스 계정에 Sheets 편집 권한이 있는지 확인
- Base64 인코딩이 올바른지 확인
- Google Sheets API가 활성화되었는지 확인

---

## 🔄 자동 배포

GitHub에 코드를 푸시하면 Vercel이 자동으로 재배포합니다:

```bash
git add .
git commit -m "Update website"
git push origin main
```

Vercel이 자동으로:
1. 변경사항 감지
2. 빌드 실행
3. 새 버전 배포
4. 이전 버전 유지 (롤백 가능)

---

## 📊 모니터링

### Vercel 대시보드

- **Analytics:** 방문자 통계, 페이지 뷰
- **Logs:** 실시간 로그 확인
- **Deployments:** 배포 히스토리
- **Speed Insights:** 성능 분석

### 접근 방법

1. https://vercel.com/dashboard 방문
2. `taebaek-landing` 프로젝트 선택
3. 각 탭에서 정보 확인

---

## 💰 비용

### 무료 티어 (Hobby Plan)

- ✅ 무제한 배포
- ✅ 월 100GB 대역폭
- ✅ SSL 인증서 자동
- ✅ 커스텀 도메인
- ✅ 자동 배포

대부분의 소규모 ~ 중규모 웹사이트에 충분합니다!

### 유료 플랜 (Pro Plan - $20/월)

트래픽이 많아지면 업그레이드:
- 월 1TB 대역폭
- 우선 지원
- 팀 협업 기능

---

## 🎉 완료!

축하합니다! 이제 영구적으로 접근 가능한 웹사이트가 생성되었습니다.

**웹사이트 URL:** `https://taebaek-landing.vercel.app`

### 다음 단계

- [ ] 커스텀 도메인 연결
- [ ] Google Analytics 설정
- [ ] SEO 최적화
- [ ] 성능 모니터링

---

## 📞 도움이 필요하신가요?

- Vercel 문서: https://vercel.com/docs
- Vercel 커뮤니티: https://github.com/vercel/vercel/discussions
- 프로젝트 문서: `DEPLOYMENT.md` 참고

---

**배포 완료 시간:** 약 5분  
**유지비용:** 무료  
**업데이트:** GitHub 푸시로 자동  
**SSL:** 자동 적용  
**성능:** 글로벌 CDN
