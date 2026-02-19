# 팀원 협업 가이드

## 🤝 GitHub 저장소에 팀원 초대하기

### 방법 1: GitHub 웹사이트에서 초대 (권장)

#### 1단계: 저장소 설정 페이지 이동

1. GitHub에서 저장소 페이지 방문:
   ```
   https://github.com/kaiabxtrade-a11y/taebaek-landing
   ```

2. 상단 메뉴에서 **"Settings"** 클릭

3. 왼쪽 사이드바에서 **"Collaborators and teams"** 클릭
   - 또는 직접 URL 접속:
   ```
   https://github.com/kaiabxtrade-a11y/taebaek-landing/settings/access
   ```

#### 2단계: 협업자 초대

1. **"Add people"** 버튼 클릭

2. 팀원의 정보 입력:
   - GitHub 사용자명 (예: `username`)
   - 또는 이메일 주소

3. 검색 결과에서 올바른 사용자 선택

4. 권한 레벨 선택:
   - **Read** (읽기 전용) - 코드 보기만 가능
   - **Write** (쓰기) - 코드 수정, 푸시 가능 ⭐ 권장
   - **Admin** (관리자) - 저장소 설정 변경 가능

5. **"Add [username] to this repository"** 클릭

#### 3단계: 초대 확인

- 팀원의 이메일로 초대 링크가 전송됩니다
- 팀원이 초대를 수락하면 저장소에 접근 가능합니다
- 초대 상태는 "Pending invite" 섹션에서 확인 가능

---

### 방법 2: GitHub CLI로 초대 (고급)

현재 샌드박스 환경에서 실행 가능합니다:

```bash
# 협업자 초대 (Write 권한)
gh api \
  --method PUT \
  -H "Accept: application/vnd.github+json" \
  /repos/kaiabxtrade-a11y/taebaek-landing/collaborators/USERNAME \
  -f permission='push'

# 초대 목록 확인
gh api \
  -H "Accept: application/vnd.github+json" \
  /repos/kaiabxtrade-a11y/taebaek-landing/invitations
```

**USERNAME**을 팀원의 GitHub 사용자명으로 변경하세요.

---

## 👥 권한 레벨 설명

| 권한 | 할 수 있는 작업 | 추천 대상 |
|------|----------------|-----------|
| **Read** | - 코드 보기<br>- 이슈/PR 생성<br>- 댓글 작성 | 외부 검토자, 클라이언트 |
| **Write** | - Read 권한 모두<br>- 코드 푸시<br>- 브랜치 생성/삭제<br>- PR 머지 | 개발 팀원 ⭐ |
| **Admin** | - Write 권한 모두<br>- 저장소 설정 변경<br>- 협업자 관리<br>- 저장소 삭제 | 프로젝트 리더 |

**권장:** 대부분의 팀원에게는 **Write** 권한이 적합합니다.

---

## 🔄 협업 워크플로우

### Git 브랜치 전략

#### 기본 브랜치 구조

```
main (프로덕션)
  ↑
develop (개발)
  ↑
feature/기능명 (기능 개발)
```

#### 브랜치 명명 규칙

```bash
# 새 기능 개발
feature/add-contact-form
feature/update-product-images

# 버그 수정
fix/inquiry-form-validation
fix/mobile-layout-issue

# 디자인 변경
design/update-hero-section
design/improve-footer

# 문서 작업
docs/update-readme
docs/add-deployment-guide
```

---

### 협업 프로세스 (권장)

#### 1. 저장소 클론

팀원이 처음 작업을 시작할 때:

```bash
# 저장소 클론
git clone https://github.com/kaiabxtrade-a11y/taebaek-landing.git
cd taebaek-landing

# 의존성 설치
pnpm install

# 환경 변수 설정
cp .env.example .env
# .env 파일 편집

# 개발 서버 실행
pnpm dev
```

#### 2. 새 기능 개발

```bash
# 최신 코드 가져오기
git checkout main
git pull origin main

# 새 브랜치 생성
git checkout -b feature/new-feature

# 코드 작성 및 테스트
# ... 작업 ...

# 변경사항 확인
git status
git diff

# 커밋
git add .
git commit -m "Add new feature: 기능 설명"

# GitHub에 푸시
git push origin feature/new-feature
```

#### 3. Pull Request 생성

1. GitHub 저장소 페이지 방문
2. **"Compare & pull request"** 버튼 클릭
3. PR 제목과 설명 작성:
   ```markdown
   ## 변경 사항
   - 새로운 연락처 폼 추가
   - 유효성 검증 로직 구현
   
   ## 테스트
   - [x] 로컬에서 테스트 완료
   - [x] 모바일 반응형 확인
   
   ## 스크린샷
   (스크린샷 첨부)
   ```
4. **"Create pull request"** 클릭

#### 4. 코드 리뷰 및 머지

- 팀원이 코드 리뷰
- 필요시 수정 사항 반영
- 승인 후 **"Merge pull request"** 클릭
- 브랜치 삭제 (선택사항)

#### 5. 로컬 업데이트

```bash
# main 브랜치로 전환
git checkout main

# 최신 변경사항 가져오기
git pull origin main

# 작업 완료된 브랜치 삭제
git branch -d feature/new-feature
```

---

## 📝 커밋 메시지 규칙

### 형식

```
타입: 간단한 설명

상세 설명 (선택사항)
```

### 타입 종류

- **feat:** 새로운 기능 추가
- **fix:** 버그 수정
- **design:** UI/UX 디자인 변경
- **style:** 코드 포맷팅 (기능 변경 없음)
- **refactor:** 코드 리팩토링
- **docs:** 문서 수정
- **test:** 테스트 코드 추가/수정
- **chore:** 빌드 설정, 패키지 업데이트 등

### 예시

```bash
# 좋은 예
git commit -m "feat: Add inquiry form validation"
git commit -m "fix: Resolve mobile menu overlay issue"
git commit -m "design: Update hero section background image"
git commit -m "docs: Add collaboration guide"

# 나쁜 예
git commit -m "update"
git commit -m "fix bug"
git commit -m "asdf"
```

---

## 🛡️ 브랜치 보호 규칙 (선택사항)

### main 브랜치 보호 설정

프로덕션 코드 안정성을 위해 권장:

1. GitHub 저장소 → **Settings** → **Branches**
2. **"Add rule"** 클릭
3. Branch name pattern: `main`
4. 다음 옵션 활성화:
   - ✅ **Require a pull request before merging**
   - ✅ **Require approvals** (최소 1명)
   - ✅ **Require status checks to pass** (CI 설정 시)
   - ✅ **Require branches to be up to date**
5. **"Create"** 클릭

이제 main 브랜치에 직접 푸시할 수 없으며, 반드시 PR을 통해야 합니다.

---

## 🔔 알림 설정

### GitHub 알림 설정

팀원이 다음을 설정하도록 안내:

1. GitHub 프로필 → **Settings** → **Notifications**
2. **"Watching"** 섹션에서 알림 받을 이벤트 선택:
   - ✅ Pull requests
   - ✅ Issues
   - ✅ Releases
3. 이메일 또는 웹 알림 선택

### 저장소 Watch 설정

1. 저장소 페이지 상단의 **"Watch"** 버튼 클릭
2. 알림 레벨 선택:
   - **All Activity** - 모든 활동 알림
   - **Issues and PRs** - 이슈와 PR만 알림 (권장)
   - **Releases only** - 릴리스만 알림
   - **Ignore** - 알림 받지 않음

---

## 🚀 배포 권한

### Vercel 팀 협업

Vercel에 배포한 경우:

1. Vercel 대시보드 → 프로젝트 선택
2. **"Settings"** → **"Members"**
3. **"Invite"** 버튼 클릭
4. 팀원의 이메일 입력
5. 역할 선택:
   - **Viewer** - 보기만 가능
   - **Developer** - 배포 가능
   - **Admin** - 모든 권한

### Railway 팀 협업

Railway에 배포한 경우:

1. Railway 프로젝트 대시보드
2. **"Settings"** → **"Members"**
3. 팀원 초대

---

## 📋 협업 체크리스트

### 프로젝트 리더 (저장소 소유자)

- [ ] GitHub 저장소에 팀원 초대 (Write 권한)
- [ ] 환경 변수 공유 (.env 파일 내용)
- [ ] Google Sheets API 키 공유 (필요시)
- [ ] 브랜치 보호 규칙 설정 (선택)
- [ ] 배포 플랫폼에 팀원 초대 (Vercel/Railway)
- [ ] 협업 가이드 공유 (이 문서)

### 팀원 (협업자)

- [ ] GitHub 초대 수락
- [ ] 저장소 클론
- [ ] 의존성 설치 (`pnpm install`)
- [ ] 환경 변수 설정 (`.env` 파일)
- [ ] 개발 서버 실행 확인 (`pnpm dev`)
- [ ] 브랜치 전략 이해
- [ ] 커밋 메시지 규칙 숙지
- [ ] 첫 PR 생성 및 머지 연습

---

## 🔧 환경 변수 공유

### 보안 주의사항

**절대 하지 말 것:**
- ❌ `.env` 파일을 GitHub에 커밋
- ❌ 환경 변수를 공개 채널에 공유
- ❌ API 키를 코드에 하드코딩

**권장 방법:**

#### 방법 1: 안전한 메시지로 공유
- Slack DM, 이메일 등 비공개 채널 사용
- 공유 후 메시지 삭제

#### 방법 2: 비밀번호 관리 도구 사용
- 1Password, LastPass 등의 팀 볼트 사용
- 환경 변수를 Secure Note로 저장

#### 방법 3: .env.example 파일 제공

```bash
# .env.example 파일 생성 (값은 비워둠)
NODE_ENV=development
PORT=3000
JWT_SECRET=
VITE_GOOGLE_SHEET_ID=
GOOGLE_SERVICE_ACCOUNT_KEY_BASE64=
```

팀원이 `.env.example`을 복사하여 `.env`로 만들고 실제 값을 입력:

```bash
cp .env.example .env
# .env 파일 편집
```

---

## 💬 커뮤니케이션 도구

### GitHub Issues

작업 관리 및 버그 추적:

```markdown
# 이슈 템플릿 예시

## 버그 리포트
**설명:** 모바일에서 메뉴가 제대로 닫히지 않음
**재현 방법:**
1. 모바일 화면 크기로 변경
2. 햄버거 메뉴 클릭
3. 메뉴 항목 클릭

**예상 동작:** 메뉴가 자동으로 닫혀야 함
**실제 동작:** 메뉴가 열린 상태로 유지됨

**스크린샷:** (첨부)
**환경:** iOS Safari 17
```

### GitHub Projects (선택사항)

칸반 보드로 작업 관리:

1. 저장소 → **"Projects"** 탭
2. **"New project"** 클릭
3. 템플릿 선택: **"Board"**
4. 컬럼 생성: To Do, In Progress, Done
5. 이슈를 카드로 추가

---

## 🎓 Git 명령어 치트시트

### 기본 명령어

```bash
# 상태 확인
git status

# 변경사항 확인
git diff

# 브랜치 목록
git branch

# 브랜치 전환
git checkout branch-name

# 새 브랜치 생성 및 전환
git checkout -b new-branch

# 변경사항 스테이징
git add .
git add file.txt

# 커밋
git commit -m "message"

# 푸시
git push origin branch-name

# 풀
git pull origin main

# 브랜치 삭제
git branch -d branch-name
```

### 고급 명령어

```bash
# 최신 변경사항 가져오기 (머지 안함)
git fetch origin

# 커밋 취소 (로컬만)
git reset HEAD~1

# 변경사항 임시 저장
git stash
git stash pop

# 브랜치 병합
git merge branch-name

# 리베이스
git rebase main

# 로그 확인
git log --oneline --graph
```

---

## 🆘 문제 해결

### 충돌(Conflict) 해결

```bash
# 1. 최신 코드 가져오기
git pull origin main

# 2. 충돌 파일 확인
git status

# 3. 충돌 부분 수동 수정
# <<<<<<< HEAD
# 내 코드
# =======
# 다른 사람 코드
# >>>>>>> branch-name

# 4. 수정 후 스테이징
git add .

# 5. 커밋
git commit -m "Resolve merge conflict"

# 6. 푸시
git push origin branch-name
```

### 실수로 잘못된 브랜치에 커밋한 경우

```bash
# 1. 커밋 취소 (변경사항은 유지)
git reset HEAD~1

# 2. 올바른 브랜치로 전환
git checkout correct-branch

# 3. 다시 커밋
git add .
git commit -m "message"
git push origin correct-branch
```

---

## 📚 추가 리소스

### Git 학습 자료

- **Git 공식 문서:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com
- **Learn Git Branching:** https://learngitbranching.js.org (인터랙티브 튜토리얼)

### 프로젝트 문서

- `README.md` - 프로젝트 개요
- `QUICK_START.md` - 빠른 시작 가이드
- `DEPLOYMENT.md` - 배포 가이드
- `PROJECT_INFO.md` - 상세 정보

---

## ✅ 협업 시작하기

### 1. 팀원 초대 (지금 바로)

GitHub 웹사이트에서:
```
https://github.com/kaiabxtrade-a11y/taebaek-landing/settings/access
```

→ **"Add people"** → 팀원 검색 → **Write** 권한 선택 → 초대

### 2. 환경 변수 공유

안전한 방법으로 `.env` 파일 내용 공유

### 3. 첫 작업 시작

팀원이 저장소 클론 후 개발 환경 설정

### 4. 협업 규칙 합의

- 브랜치 전략
- 커밋 메시지 규칙
- PR 리뷰 프로세스

---

**저장소:** https://github.com/kaiabxtrade-a11y/taebaek-landing  
**협업 준비 완료!** 🎉
