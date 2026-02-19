# 로지스올 엔지니어링 디자인 분석 및 리뉴얼 계획

## 1. 디자인 분석 (Clean & Trendy Industrial)

### Typography
- **Font**: 산세리프 계열의 깔끔하고 모던한 폰트 사용 (Noto Sans KR과 유사).
- **Style**: 헤드라인은 매우 굵고(Bold/Black) 크며, 자간이 좁아 단단한 느낌을 줌. 영문 폰트는 기하학적이고 테크니컬한 느낌.
- **Hierarchy**: 크기 대비가 매우 명확함. 핵심 메시지는 압도적으로 크게, 설명 텍스트는 작고 간결하게 배치.

### Color Palette
- **Primary**: Deep Green / Teal 계열 (#005F4B 유사) - 신뢰감과 친환경, 안전을 상징.
- **Secondary**: Lime Green / Neon Green (#4ADE80 유사) - 혁신, 에너지, 포인트 강조.
- **Background**: Dark Theme (Hero Section) & Clean White (Content Section).
- **Text**: White (on Dark), Dark Grey (on White).

### Layout & UI Elements
- **Hero Section**: 풀스크린 배경 이미지/비디오 + 중앙 정렬된 거대한 타이포그래피.
- **Navigation**: 상단 투명 헤더, 심플한 텍스트 메뉴.
- **Buttons**: 테두리가 있는 고스트 버튼(Ghost Button) 또는 네온 컬러의 솔리드 버튼. 직각에 가까운 둥근 모서리.
- **Grid**: 넓은 여백을 활용한 시원한 레이아웃. 카드형 배치가 아닌, 이미지와 텍스트가 겹치거나 여백을 두고 배치되는 매거진 스타일.
- **Visuals**: 고해상도 현장 이미지, 어두운 오버레이를 통해 텍스트 가독성 확보.

## 2. 리뉴얼 계획 (태백산업기계 적용)

### 컨셉: "Smart Industrial Trust"
기존의 'Industrial Trust' 컨셉을 유지하되, 로지스올의 '트렌디함'과 '깔끔함'을 더해 한 단계 업그레이드합니다.

### 주요 변경 사항
1.  **폰트 변경**:
    *   전체 폰트: **Noto Sans KR** 적용 (사용자 요청).
    *   헤드라인: Weight 700(Bold) 이상, 자간 -0.02em 정도로 좁혀서 단단한 느낌 강화.
2.  **컬러 튜닝**:
    *   기존 Navy Blue를 유지하되, 조금 더 깊고 세련된 **Midnight Blue**로 조정.
    *   포인트 컬러인 Orange를 유지하되, 너무 튀지 않는 **Vibrant Orange**로 조정하여 세련미 더함.
    *   배경을 완전히 어둡게 하거나(Hero), 완전히 밝게(Body) 하여 대비 극대화.
3.  **레이아웃 개선**:
    *   **Hero Section**: 텍스트 크기를 키우고, 배경 이미지를 더 어둡게 처리하여 텍스트 집중도 향상. 네비게이션 바를 더 심플하게 변경.
    *   **Content Section**: 카드 UI의 테두리를 없애거나 아주 얇게 처리하고, 그림자를 은은하게 변경하여 모던함 강조. 여백을 2배로 늘려 시원한 느낌 제공.
    *   **Icons**: 라인 아이콘(Lucide)을 유지하되, 선 두께를 얇게 조정하여 세련된 느낌.

### 실행 단계
1.  `index.html`: Noto Sans KR 폰트 CDN 적용 (이미 적용됨, 확인).
2.  `index.css`: :root 변수 조정 (컬러, 폰트 설정).
3.  `Home.tsx`:
    *   Hero 섹션 타이포그래피 스타일 변경 (더 크고 굵게).
    *   섹션별 여백(padding) 확대.
    *   카드 디자인 간소화 (Flat & Minimal).
    *   버튼 스타일 변경 (모던한 직각/약간 둥근 스타일).
