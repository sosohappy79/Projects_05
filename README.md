# soyoung | Portfolio

순수 HTML, CSS, JavaScript만으로 만든 **반응형 개인 포트폴리오 웹사이트**입니다.
외부 프레임워크·라이브러리 없이 "사용자 이벤트 → 상태 변경 → DOM 업데이트" 흐름을 직접 구현했고, GitHub API를 연동해 내 저장소를 Projects 섹션에 동적으로 렌더링합니다.

## 목차

- [1. 프로젝트 소개](#1-프로젝트-소개)
  - [1-1. 바로가기](#1-1-바로가기)
  - [1-2. 프로젝트 설명](#1-2-프로젝트-설명)
- [2. 스크린샷](#2-스크린샷)
  - [2-1. 데스크톱](#2-1-데스크톱)
  - [2-2. 모바일](#2-2-모바일)
- [3. 사용 기술](#3-사용-기술)
- [4. 주요 기능](#4-주요-기능)
  - [4-1. 반응형 레이아웃](#4-1-반응형-레이아웃)
  - [4-2. 인터랙티브 UI](#4-2-인터랙티브-ui)
  - [4-3. GitHub API 연동](#4-3-github-api-연동)
  - [4-4. 문의 폼 유효성 검사](#4-4-문의-폼-유효성-검사)
  - [4-5. 상태 유지](#4-5-상태-유지)
- [5. 기준값](#5-기준값)
- [6. 폴더 구조](#6-폴더-구조)
- [7. 구현 설명](#7-구현-설명)
  - [7-1. 시맨틱 마크업](#7-1-시맨틱-마크업)
  - [7-2. Flexbox와 Grid 선택 기준](#7-2-flexbox와-grid-선택-기준)
  - [7-3. DOM 선택과 이벤트 연결](#7-3-dom-선택과-이벤트-연결)
  - [7-4. 상태 렌더링 흐름](#7-4-상태-렌더링-흐름)
  - [7-5. 비동기 처리](#7-5-비동기-처리)
- [8. 로컬 실행 및 설정](#8-로컬-실행-및-설정)
  - [8-1. 로컬 실행 방법](#8-1-로컬-실행-방법)
  - [8-2. 설정 변경](#8-2-설정-변경)
- [9. 개발 환경 및 제약](#9-개발-환경-및-제약)
- [10. 보너스 과제](#10-보너스-과제)
  - [10-1. 프로젝트 필터링](#10-1-프로젝트-필터링)
  - [10-2. 타이핑 효과](#10-2-타이핑-효과)
  - [10-3. 폼 실제 전송](#10-3-폼-실제-전송)
  - [10-4. 시스템 다크 모드 감지](#10-4-시스템-다크-모드-감지)

---

## 1. 프로젝트 소개

### 1-1. 바로가기

| 구분 | 주소 |
|---|---|
| 배포 URL (GitHub Pages) | https://sosohappy79.github.io/Projects_05/ |
| GitHub 저장소 | https://github.com/sosohappy79/Projects_05.git |

### 1-2. 프로젝트 설명

Codyssey 과제를 통해 학습한 내용을 소개하는 1페이지 포트폴리오입니다.
Hero, About, Skills, Projects, Contact, Footer 6개 섹션으로 구성되며, 모바일·태블릿·데스크톱 어디서든 레이아웃이 최적화되도록 모바일 퍼스트로 제작했습니다.

## 2. 스크린샷

### 2-1. 데스크톱

| 라이트 모드 | 다크 모드 |
|---|---|
| ![데스크톱 라이트 모드 화면](images/screenshots/screenshot-desktop.png) | ![데스크톱 다크 모드 화면](images/screenshots/screenshot-desktop-dark.png) |

### 2-2. 모바일

| 라이트 모드 | 다크 모드 |
|---|---|
| ![모바일 라이트 모드 화면](images/screenshots/screenshot-mobile.png) | ![모바일 다크 모드 화면](images/screenshots/screenshot-mobile-dark.png) |

## 3. 사용 기술

- **HTML5**: 시맨틱 마크업 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, box-shadow
- **JavaScript (ES6+)**: DOM 조작, 이벤트 처리, 화살표 함수, 템플릿 리터럴, 구조분해 할당, 배열 메서드(`map`, `filter`, `forEach`), `fetch`, `async/await`, `localStorage`, `IntersectionObserver`
- **GitHub REST API**: 저장소 목록 조회
- **GitHub Pages**: 배포
- **Formspree**: 문의 폼 실제 전송
- **허용된 외부 리소스**: Google Fonts (Noto Sans KR, Space Grotesk, IBM Plex Mono), Font Awesome

> React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리는 사용하지 않았습니다.

## 4. 주요 기능

### 4-1. 반응형 레이아웃

- 모바일 퍼스트로 작성하고 `min-width` 미디어 쿼리로 확장합니다. (768px 태블릿, 1024px 데스크톱)
- 모바일에서는 내비게이션 메뉴가 숨겨지고 햄버거 버튼이 나타납니다.
- Hero, About, Skills, Projects, Contact, Footer 섹션을 포함합니다.

### 4-2. 인터랙티브 UI

| 기능 | 동작 | 사용한 코드 |
|---|---|---|
| 햄버거 메뉴 | 클릭하면 열리고, 다시 클릭하면 닫힘. 메뉴 링크·바깥 영역 클릭, `Escape` 키, 768px 이상으로 확대할 때도 닫힘 | `classList.toggle('active')`, `classList.remove('active')` |
| 부드러운 스크롤 | 내비게이션 클릭 시 해당 섹션으로 부드럽게 이동 | CSS `scroll-behavior: smooth` |
| 스크롤 탑 버튼 | 일정 이상 스크롤하면 나타나고, 클릭하면 맨 위로 이동 | `window.scrollTo({ top: 0, behavior: 'smooth' })` |
| 헤더 배경 변경 | 일정 이상 스크롤하면 헤더 배경이 바뀜 | `header.classList.toggle('scrolled', ...)` |
| 다크 모드 | 토글 버튼으로 테마 전환 | `document.documentElement.dataset.theme`, `[data-theme="dark"]` |
| 스크롤 애니메이션 | 섹션이 화면에 들어오면 나타남 | `IntersectionObserver`, `classList.add('show')` |

### 4-3. GitHub API 연동

- `fetch`와 `async/await`로 GitHub API(`https://api.github.com/users/{아이디}/repos`)를 호출합니다.
- 응답 데이터를 `map()`으로 카드 HTML로 변환해 Projects 섹션에 렌더링합니다.
- 상태별 UI를 표시합니다.

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너와 "로딩 중..." |
| 성공 | 저장소 카드 목록 (Grid) |
| 에러 | 에러 메시지와 **다시 시도** 버튼 (요청 한도 초과 403 응답 포함) |
| 빈 데이터 | "표시할 프로젝트가 없습니다." |

> GitHub API는 인증 없이 호출하면 시간당 60회로 제한됩니다. 짧은 시간 안에 반복 새로고침은 피해주세요.

### 4-4. 문의 폼 유효성 검사

- 이름, 이메일, 메시지 필수값을 검증합니다. (빈 필드 제출 불가)
- 이메일 형식을 정규식으로 검증합니다.
- 에러 메시지를 각 입력 필드 바로 아래에 표시합니다.
- 제출 시 `event.preventDefault()`로 기본 동작을 막고, 결과 메시지를 표시합니다.

### 4-5. 상태 유지

- 다크 모드 설정을 `localStorage`에 저장해, 새로고침 후에도 유지됩니다.

## 5. 기준값

- 맨 위로 버튼: 스크롤 300px 이상
- 헤더 배경 변경: 스크롤 60px 이상
- 스크롤 애니메이션 threshold: 0.2
- 모바일 내비게이션(햄버거): 뷰포트 너비 768px 미만
- 반응형 브레이크포인트: 768px(태블릿), 1024px(데스크톱)
- 타이핑 효과 속도: 글자당 90ms (삭제 시 45ms)

기준값은 `js/main.js` 상단의 `CONFIG` 객체와 `IntersectionObserver` 옵션에서 수정할 수 있습니다.

```js
const CONFIG = {
  githubUsername: 'sosohappy79',
  headerScrollY: 60,   // 헤더 배경 변경 기준 (px)
  scrollTopY: 300,     // 스크롤 탑 버튼 표시 기준 (px)
  typingSpeed: 90      // 타이핑 속도 (ms)
};

// 스크롤 애니메이션 threshold
{ threshold: 0.2 }
```

## 6. 폴더 구조

```text
Projects_05/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── about.png
    ├── profile.png
    ├── hero.png
    ├── contact.png
    ├── state-empty.jpg
    ├── state-error.jpg
    └── screenshots/
        ├── screenshot-desktop.png
        ├── screenshot-desktop-dark.png
        ├── screenshot-mobile.png
        └── screenshot-mobile-dark.png
```

## 7. 구현 설명

### 7-1. 시맨틱 마크업

`header`/`nav`/`main`/`section`/`article`/`footer`로 문서의 의미와 구조를 나눴습니다. 주제별 묶음은 `section`, 독립적으로 읽히는 카드·글(자기소개, 스킬 카드, 프로젝트 카드)은 `article`로 구분했고, 각 섹션은 `aria-labelledby`로 제목과 연결했습니다. 폼의 모든 입력 요소에는 `label`을 `for`-`id`로 연결했습니다.

### 7-2. Flexbox와 Grid 선택 기준

- **Flexbox (1차원 정렬)**: 로고·메뉴·버튼이 한 줄에 놓이는 내비게이션, 버튼 묶음, 푸터처럼 한 방향으로 나열하고 정렬하는 곳에 사용했습니다.
- **Grid (2차원 배치)**: 프로젝트 카드처럼 행과 열이 함께 있는 곳에 `repeat(auto-fit, minmax(...))`를 사용해, 미디어 쿼리 없이도 화면 너비에 따라 열 수가 자동으로 바뀌게 했습니다.

### 7-3. DOM 선택과 이벤트 연결

`querySelector`/`querySelectorAll`로 요소를 선택하고 `addEventListener`로 `click`, `submit`, `scroll`, `input` 이벤트를 연결했습니다. HTML에는 `onclick` 속성과 인라인 스타일을 쓰지 않았습니다.

### 7-4. 상태 렌더링 흐름

| 기능 | 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 click | `currentTheme` (`light`/`dark`) | `data-theme` 속성 변경으로 전체 스타일 전환, `localStorage` 저장 |
| GitHub 프로젝트 | 페이지 로드, 다시 시도 click | `loading` / `success` / `error` / `empty` | 상태별 영역 표시·숨김, 카드 렌더링 |
| 폼 검증 | input, blur, submit | 필드별 유효 여부 (`aria-invalid`) | 에러 메시지 표시·숨김, 테두리 색 변경 |
| 언어 필터 | 필터 버튼 click | `selectedLanguage` | 조건에 맞는 카드만 다시 렌더링 |

### 7-5. 비동기 처리

`fetch`로 GitHub API를 호출하고 `try/catch`로 오류를 처리합니다. 요청 중에는 로딩 UI를, 성공하면 카드 목록을, 실패하면 에러 메시지와 다시 시도 버튼을, 데이터가 없으면 빈 상태 메시지를 보여줍니다.

## 8. 로컬 실행 및 설정

### 8-1. 로컬 실행 방법

1. 저장소를 내려받습니다.

   ```bash
   git clone https://github.com/sosohappy79/Projects_05.git
   ```

2. VS Code로 프로젝트 폴더를 엽니다.
3. **Live Server** 확장 프로그램을 설치합니다.
4. `index.html`을 우클릭해 **Open with Live Server**를 선택합니다.

GitHub API 호출을 위해 인터넷 연결이 필요합니다.

### 8-2. 설정 변경

- **GitHub 계정 변경**: `js/main.js`의 `CONFIG.githubUsername` 값을 수정합니다.
- **문의 폼 수신 주소 변경**: `index.html`의 `form#contact-form`의 `action`을 본인의 Formspree 엔드포인트로 교체합니다.
- **기준값 변경**: [5. 기준값](#5-기준값)을 참고하고, 변경 시 이 문서도 함께 수정합니다.

## 9. 개발 환경 및 제약

- 최신 Chrome 브라우저 기준으로 동작을 확인했습니다.
- `var` 대신 `const`/`let`만 사용했습니다.
- HTML `onclick` 속성과 인라인 스타일(`style="..."`)을 사용하지 않았습니다.
- 모든 이미지에 `alt`를 지정하고, 모션 최소화 설정(`prefers-reduced-motion`)을 존중합니다.

## 10. 보너스 과제

### 10-1. 프로젝트 필터링

GitHub 프로젝트를 언어별로 필터링하는 버튼을 만들고, `array.filter()`로 목록을 걸러냅니다.

| 단계 | 사용한 코드 |
|---|---|
| 언어 목록 추출 | `repositories.map(...)`, `.filter(Boolean)`, `new Set(...)`, `.sort(...)` |
| 필터 버튼 생성 | 템플릿 리터럴 + `.map(...).join('')` → `projectFilter.innerHTML` |
| 버튼 클릭 처리 | `event.target.closest('[data-language]')`, `dataset.language`, `classList.toggle('active', ...)` |
| 목록 필터링 | `repositories.filter((repository) => repository.language === selectedLanguage)` |

```js
// 1) 저장소의 언어 목록 추출 (중복 제거, 정렬)
const languages = [
  'All',
  ...new Set(
    repositories
      .map((repository) => repository.language)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b))
  )
];

// 2) 선택된 언어로 목록 필터링 (array.filter)
const filteredRepositories = selectedLanguage === 'All'
  ? repositories
  : repositories.filter((repository) => repository.language === selectedLanguage);

// 3) 필터 버튼 클릭 → 상태 변경 → 다시 렌더링
projectFilter.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-language]');
  if (!filterButton) return;

  selectedLanguage = filterButton.dataset.language;
  renderProjects();
});
```

### 10-2. 타이핑 효과

Hero 섹션에 문구가 타자기처럼 한 글자씩 나타났다가 지워지고, 다음 문구로 넘어갑니다.

| 단계 | 사용한 코드 |
|---|---|
| 한 글자씩 출력 | `currentMessage.slice(0, characterIndex)` → `element.textContent` |
| 반복 실행 | `window.setTimeout(type, speed)` |
| 문구 순환 | `messageIndex = (messageIndex + 1) % messages.length` |
| 커서 깜빡임 | CSS `@keyframes cursor-blink`, `.typing-cursor` |

```js
const type = () => {
  const currentMessage = messages[messageIndex];

  if (!deleting) {
    characterIndex += 1;
    element.textContent = currentMessage.slice(0, characterIndex);
    if (characterIndex >= currentMessage.length) {
      deleting = true;
      window.setTimeout(type, 1500);   // 다 쓴 뒤 잠시 멈춤
      return;
    }
  } else {
    characterIndex -= 1;
    element.textContent = currentMessage.slice(0, characterIndex);
    if (characterIndex <= 0) {
      deleting = false;
      messageIndex = (messageIndex + 1) % messages.length;
    }
  }

  window.setTimeout(type, deleting ? speed / 2 : speed);
};
```

### 10-3. 폼 실제 전송

Formspree를 연동해 문의 폼 내용을 실제 이메일로 전송합니다.

| 단계 | 사용한 코드 |
|---|---|
| 전송 주소 | `<form action="https://formspree.io/f/폼ID" method="POST">` |
| 기본 동작 방지 | `event.preventDefault()` |
| 전송 | `fetch(formAction, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } })` |
| 성공 판단 | `response.ok` |
| 성공 처리 | `contactForm.reset()`, 성공 메시지 표시 |
| 실패 처리 | `try/catch`, 에러 메시지 표시 |
| 중복 제출 방지 | `submitButton.disabled = true` → `finally`에서 복구 |

```js
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  // ... 필수값·이메일 형식 검증 통과 후

  try {
    submitButton.disabled = true;
    submitButton.textContent = '전송 중...';

    const response = await fetch(formAction, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('메시지 전송에 실패했습니다.');

    contactForm.reset();
    formFeedback.textContent = '메시지가 성공적으로 전송되었습니다. 감사합니다!';
  } catch (error) {
    formFeedback.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
});
```

### 10-4. 시스템 다크 모드 감지

저장된 테마가 없으면 OS의 다크 모드 설정(`prefers-color-scheme`)을 따릅니다. 사용자가 직접 선택해 저장한 테마가 있으면 그 설정이 우선합니다.

| 단계 | 사용한 코드 |
|---|---|
| 시스템 설정 감지 | `window.matchMedia('(prefers-color-scheme: dark)')`, `.matches` |
| 초기 테마 결정 | `localStorage.getItem(...)` 저장값 우선 → 없으면 시스템 설정 |
| 시스템 설정 변경 감지 | `systemDarkMode.addEventListener('change', ...)` |
| 테마 적용 | `document.documentElement.dataset.theme = theme` |

```js
const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;  // 저장값 우선

  return systemDarkMode.matches ? 'dark' : 'light';                        // 없으면 시스템 설정
};

// 저장된 테마가 없을 때만 OS 설정 변경을 실시간 반영
systemDarkMode.addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_STORAGE_KEY) === null) {
    renderTheme(event.matches ? 'dark' : 'light');
  }
});
```
