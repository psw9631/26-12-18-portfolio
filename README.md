# 나를 나타내는 포트폴리오

코디세이 AI 올인원 미션 1-1로 제작한 박수완의 개인 포트폴리오입니다. 자기소개와 기술 스택을 소개하고, GitHub 공개 저장소를 프로젝트 카드로 보여줍니다.

[배포 사이트](https://psw9631.github.io/26-12-18-portfolio/) · [GitHub 저장소](https://github.com/psw9631/26-12-18-portfolio)

## 사용 기술

HTML5, CSS3, JavaScript, GitHub REST API, Formspree, GitHub Pages를 사용했습니다. 글꼴은 Google Fonts, 아이콘은 Font Awesome으로 적용했습니다.

## 주요 기능

- 모바일 우선 반응형 레이아웃과 햄버거 메뉴
- 부드러운 섹션 이동, 상단 이동 버튼, 스크롤 등장 효과
- 라이트·다크 모드 전환, 시스템 테마 자동 감지, 사용자 선택 저장
- GitHub 프로젝트 목록과 언어별 필터, 로딩·빈 목록·오류 화면과 재시도
- 이름·이메일·메시지 입력 검증, Formspree 문의 전송 및 결과 안내
- Hero 소개 문구 타자기 효과와 움직임 감소 설정 대응

## 반응형 및 스크롤 설정

| 항목 | 기준 |
|---|---|
| 반응형 전환 | 768px, 1024px |
| 헤더 스타일 변경 | 세로 스크롤 60px 이상 |
| 맨 위로 이동 버튼 표시 | 세로 스크롤 300px 이상 |
| 요소 등장 효과 | Intersection Observer 임계값 0.2, 요소당 최초 1회 |

## 로컬 실행

```bash
git clone https://github.com/psw9631/26-12-18-portfolio.git
cd 26-12-18-portfolio
```

VS Code에서 프로젝트를 열고 Live Server로 `index.html`을 실행합니다. GitHub 프로젝트 조회와 문의 전송에는 인터넷 연결이 필요합니다.

## 스크린샷

아래는 개발 중 캡처한 화면입니다. 현재 배포본에는 GitHub 저장소 필터와 실제 문의 전송 기능이 추가되어 있습니다.

### 데스크톱

![데스크톱 라이트 모드 전체 화면](screenshots/desktop.webp)

### 모바일

![모바일 라이트 모드 전체 화면](screenshots/mobile.webp)

### 다크 모드

![데스크톱 다크 모드 전체 화면](screenshots/dark-mode.webp)
