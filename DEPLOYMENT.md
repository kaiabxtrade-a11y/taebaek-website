# 태백산업기계 웹사이트 배포 가이드

## 배포 옵션

영구적인 웹사이트 운영을 위한 여러 배포 옵션을 제공합니다.

---

## 옵션 1: Vercel (권장 - 가장 쉬움)

Vercel은 무료 티어를 제공하며, GitHub와 자동 연동되어 가장 쉽게 배포할 수 있습니다.

### 단계별 가이드

#### 1. Vercel 계정 생성
- https://vercel.com 방문
- GitHub 계정으로 로그인

#### 2. 프로젝트 임포트
- "Add New Project" 클릭
- GitHub 저장소 `kaiabxtrade-a11y/taebaek-landing` 선택
- "Import" 클릭

#### 3. 환경 변수 설정
다음 환경 변수들을 Vercel 대시보드에서 설정:

```
NODE_ENV=production
JWT_SECRET=your-secret-key-here
VITE_GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=your-base64-encoded-key
```

선택사항 (OAuth 사용시):
```
OAUTH_SERVER_URL=
OWNER_OPEN_ID=
VITE_OAUTH_PORTAL_URL=
VITE_APP_ID=
```

#### 4. 빌드 설정
- Build Command: `pnpm build`
- Output Directory: `dist`
- Install Command: `pnpm install`

#### 5. 배포
- "Deploy" 버튼 클릭
- 자동으로 빌드 및 배포 진행
- 배포 완료 후 URL 제공 (예: `https://taebaek-landing.vercel.app`)

### 자동 배포
- GitHub에 푸시할 때마다 자동으로 재배포됩니다
- 프리뷰 배포: Pull Request마다 별도 URL 생성

### 커스텀 도메인 연결
1. Vercel 프로젝트 설정 → Domains
2. 도메인 추가 (예: `www.taebaek.com`)
3. DNS 레코드 설정 (Vercel이 자동 안내)

---

## 옵션 2: Railway

Railway는 간단한 배포와 데이터베이스 호스팅을 제공합니다.

### 단계별 가이드

#### 1. Railway 계정 생성
- https://railway.app 방문
- GitHub 계정으로 로그인

#### 2. 프로젝트 생성
- "New Project" 클릭
- "Deploy from GitHub repo" 선택
- `kaiabxtrade-a11y/taebaek-landing` 저장소 선택

#### 3. 환경 변수 설정
Railway 대시보드에서 환경 변수 추가:
```
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secret-key-here
VITE_GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=your-base64-encoded-key
```

#### 4. MySQL 데이터베이스 추가 (선택사항)
- "New" → "Database" → "MySQL" 선택
- 자동으로 `DATABASE_URL` 환경 변수 생성됨

#### 5. 배포
- 자동으로 빌드 및 배포 진행
- 공개 URL 제공

---

## 옵션 3: Docker + VPS

자체 서버에서 Docker를 사용한 배포입니다.

### 준비물
- VPS (AWS EC2, DigitalOcean, Vultr 등)
- Docker 설치 완료

### 단계별 가이드

#### 1. 서버에 코드 클론
```bash
git clone https://github.com/kaiabxtrade-a11y/taebaek-landing.git
cd taebaek-landing
```

#### 2. 환경 변수 설정
`.env` 파일 생성:
```bash
nano .env
```

필수 환경 변수 입력:
```env
NODE_ENV=production
PORT=3000
JWT_SECRET=your-secret-key-here
VITE_GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=your-base64-encoded-key
```

#### 3. Docker 이미지 빌드
```bash
docker build -t taebaek-landing .
```

#### 4. Docker 컨테이너 실행
```bash
docker run -d \
  --name taebaek-landing \
  -p 80:3000 \
  --env-file .env \
  --restart unless-stopped \
  taebaek-landing
```

#### 5. 상태 확인
```bash
docker ps
docker logs taebaek-landing
```

#### 6. Nginx 리버스 프록시 설정 (선택사항)
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 7. SSL 인증서 설정 (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 옵션 4: PM2 (Node.js 프로세스 관리자)

Docker 없이 직접 Node.js를 실행하는 방법입니다.

### 단계별 가이드

#### 1. 서버 준비
```bash
# Node.js 22 설치
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# pnpm 설치
npm install -g pnpm

# PM2 설치
npm install -g pm2
```

#### 2. 코드 클론 및 빌드
```bash
git clone https://github.com/kaiabxtrade-a11y/taebaek-landing.git
cd taebaek-landing
pnpm install
pnpm build
```

#### 3. 환경 변수 설정
`.env` 파일 생성 및 설정

#### 4. PM2로 실행
```bash
pm2 start dist/index.js --name taebaek-landing
pm2 save
pm2 startup
```

#### 5. 모니터링
```bash
pm2 status
pm2 logs taebaek-landing
pm2 monit
```

---

## 환경 변수 상세 설명

### 필수 환경 변수

| 변수명 | 설명 | 예시 |
|--------|------|------|
| `NODE_ENV` | 실행 환경 | `production` |
| `PORT` | 서버 포트 | `3000` |
| `JWT_SECRET` | JWT 토큰 암호화 키 | `random-secret-key-here` |
| `VITE_GOOGLE_SHEET_ID` | Google Sheets ID | `1abc...xyz` |
| `GOOGLE_SERVICE_ACCOUNT_KEY_BASE64` | 서비스 계정 키 (Base64) | `eyJ0eXAi...` |

### 선택적 환경 변수

| 변수명 | 설명 | 필요 시점 |
|--------|------|-----------|
| `DATABASE_URL` | MySQL 연결 문자열 | 데이터베이스 사용 시 |
| `OAUTH_SERVER_URL` | OAuth 서버 URL | 사용자 인증 필요 시 |
| `VITE_OAUTH_PORTAL_URL` | OAuth 포털 URL | 사용자 인증 필요 시 |
| `VITE_APP_ID` | Manus 앱 ID | OAuth 사용 시 |
| `OWNER_OPEN_ID` | 관리자 OpenID | 권한 관리 필요 시 |

---

## Google Sheets API 설정

견적 문의 기능을 위해 필수입니다.

### 1. Google Cloud Console 설정

1. https://console.cloud.google.com 방문
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. "API 및 서비스" → "라이브러리" 이동
4. "Google Sheets API" 검색 및 활성화

### 2. 서비스 계정 생성

1. "API 및 서비스" → "사용자 인증 정보"
2. "사용자 인증 정보 만들기" → "서비스 계정"
3. 서비스 계정 이름 입력 (예: `taebaek-sheets`)
4. "키" 탭 → "키 추가" → "JSON" 선택
5. JSON 키 파일 다운로드

### 3. Google Sheets 권한 설정

1. Google Sheets 문서 생성 또는 열기
2. 문서 ID 복사 (URL의 `/d/` 다음 부분)
3. "공유" 버튼 클릭
4. 서비스 계정 이메일 추가 (예: `taebaek-sheets@project.iam.gserviceaccount.com`)
5. "편집자" 권한 부여

### 4. 환경 변수 설정

```bash
# Sheets ID 설정
VITE_GOOGLE_SHEET_ID=your-sheet-id-here

# 서비스 계정 키를 Base64로 인코딩
base64 -i service-account.json -o service-account-base64.txt

# Base64 문자열을 환경 변수에 설정
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=paste-base64-string-here
```

---

## 도메인 연결

### DNS 설정

배포 플랫폼에 따라 DNS 레코드를 설정합니다:

#### Vercel
```
Type: CNAME
Name: www (또는 @)
Value: cname.vercel-dns.com
```

#### Railway
```
Type: CNAME
Name: www (또는 @)
Value: [Railway가 제공하는 CNAME]
```

#### 자체 서버 (VPS)
```
Type: A
Name: @ (또는 www)
Value: [서버 IP 주소]
```

---

## 모니터링 및 유지보수

### 로그 확인

**Vercel:**
- Vercel 대시보드 → 프로젝트 → "Logs" 탭

**Railway:**
- Railway 대시보드 → 프로젝트 → "Deployments" → 로그 확인

**Docker:**
```bash
docker logs taebaek-landing
docker logs -f taebaek-landing  # 실시간
```

**PM2:**
```bash
pm2 logs taebaek-landing
pm2 logs taebaek-landing --lines 100
```

### 업데이트 배포

**Vercel/Railway:**
- GitHub에 푸시하면 자동 배포

**Docker:**
```bash
git pull
docker build -t taebaek-landing .
docker stop taebaek-landing
docker rm taebaek-landing
docker run -d --name taebaek-landing -p 80:3000 --env-file .env --restart unless-stopped taebaek-landing
```

**PM2:**
```bash
git pull
pnpm install
pnpm build
pm2 restart taebaek-landing
```

---

## 비용 비교

| 플랫폼 | 무료 티어 | 유료 시작 가격 | 추천 대상 |
|--------|-----------|----------------|-----------|
| **Vercel** | 월 100GB 대역폭 | $20/월 | 소규모 ~ 중규모 |
| **Railway** | $5 무료 크레딧 | $5/월~ (사용량 기반) | 데이터베이스 필요 시 |
| **VPS** | 없음 | $5~10/월 | 완전한 제어 필요 시 |

---

## 문제 해결

### 빌드 실패
```bash
# 캐시 삭제 후 재시도
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### 환경 변수 오류
- 모든 필수 환경 변수가 설정되었는지 확인
- Base64 인코딩이 올바른지 확인
- 공백이나 줄바꿈이 없는지 확인

### Google Sheets 연동 실패
- 서비스 계정에 Sheets 편집 권한이 있는지 확인
- Sheets ID가 올바른지 확인
- Google Sheets API가 활성화되었는지 확인

---

## 권장 배포 방법

**초보자:** Vercel (가장 쉬움, 무료 티어)  
**중급자:** Railway (데이터베이스 포함)  
**고급자:** Docker + VPS (완전한 제어)

---

## 다음 단계

1. ✅ 프로덕션 빌드 완료
2. ⬜ 배포 플랫폼 선택
3. ⬜ 환경 변수 설정
4. ⬜ Google Sheets API 설정
5. ⬜ 도메인 연결
6. ⬜ SSL 인증서 설정
7. ⬜ 모니터링 설정

배포가 완료되면 영구적으로 접근 가능한 웹사이트가 됩니다! 🚀
