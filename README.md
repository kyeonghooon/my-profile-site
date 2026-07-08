# 강경훈 포트폴리오 웹사이트

모던하고 깔끔한 개인 프로필 웹사이트입니다. Tailwind CSS를 사용한 반응형 디자인으로 모든 기기에서 최적의 경험을 제공합니다.

## 기능

- ✨ 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 📱 모바일 네비게이션 메뉴
- 🎨 Tailwind CSS를 이용한 모던한 UI
- 🔗 스무스 스크롤 네비게이션
- 🎯 섹션별 정리된 콘텐츠

## 파일 구조

```
.
├── index.html      # 메인 웹사이트 (HTML + Tailwind CSS)
├── script.js       # 상호작용 (모바일 메뉴, 스크롤 애니메이션)
└── README.md       # 이 파일
```

## 실제 콘텐츠로 교체하기

다음 위치의 플레이스홀더를 실제 내용으로 교체해주세요:

### 1. 자기소개
- **위치**: `index.html` - About 섹션 (약 70번째 줄)
- **찾기**: `<!-- TODO: 실제 자기소개(2-3줄)로 교체 -->`
- 2-3줄의 간단한 자기소개 텍스트로 변경

### 2. 한 줄 소개
- **위치**: `index.html` - Hero 섹션 (약 50번째 줄)
- **찾기**: `<!-- TODO: 실제 한 줄 소개로 교체 -->`
- 간단한 한 줄 소개로 변경

### 3. 기술 스택
- **위치**: `index.html` - Skills 섹션 (약 110-125번째 줄)
- **찾기**: `<!-- TODO: 실제 기술 스택으로 교체 -->`
- 기술 아이콘과 함께 실제 기술명으로 변경
- 카드 개수를 늘리거나 줄일 수 있습니다

### 4. 프로젝트
- **위치**: `index.html` - Projects 섹션 (약 135-195번째 줄)
- **찾기**: `<!-- TODO: 실제 프로젝트 정보/링크로 교체 -->`
- 프로젝트 제목, 설명, 사용 기술, 링크 변경
- 프로젝트 카드를 추가하려면 기존 카드 구조를 복사하여 추가

### 5. 연락처
- **위치**: `index.html` - Contact 섹션 (약 210번째 줄)
- **찾기**: `<!-- TODO: 실제 이메일/GitHub 링크로 교체 -->`
- 이메일 주소와 GitHub 프로필 URL 변경

## 사용 방법

### 로컬에서 보기
```bash
# 프로젝트 디렉토리로 이동
cd my-profile-site

# 브라우저에서 열기
open index.html
```

또는 VS Code에서 Live Server 확장을 사용하거나, 터미널에서 Python을 사용할 수도 있습니다:
```bash
# Python 3.x
python3 -m http.server 8000
# 그 후 http://localhost:8000 접속
```

### 배포
다음 플랫폼에서 무료로 배포할 수 있습니다:

- **GitHub Pages**: 저장소를 GitHub에 푸시하고 Settings > Pages에서 활성화
- **Netlify**: 저장소를 연결하면 자동으로 배포
- **Vercel**: 저장소를 연결하면 자동으로 배포

## 색상 커스터마이징

Tailwind CSS를 사용하고 있으므로, 색상 변경은 간단합니다:

- 주요 색상: `indigo-600` → 다른 Tailwind 색상으로 변경 (예: `blue-600`, `purple-600`)
- 배경색: `bg-indigo-50` 또는 `bg-slate-50` 등으로 변경 가능

CSS 파일이 따로 없고 Tailwind CDN을 사용하므로, HTML의 클래스명만 수정하면 됩니다.

## 추가 커스터마이징

### 폰트 변경
- HTML의 `<head>` 섹션에 Google Fonts 링크 추가:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap" rel="stylesheet">
```

### 프로필 이미지 추가
- Hero 섹션에 이미지를 추가하려면, 이미지 파일을 프로젝트 디렉토리에 저장하고 `<img>` 태그 사용

### 애니메이션 효과 추가
- 추가 애니메이션은 `script.js`에 JavaScript 코드 추가
- 또는 Tailwind CSS의 내장 애니메이션 클래스 활용

## 라이선스

자유롭게 수정하여 사용하세요!
