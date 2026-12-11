# soyoung | Portfolio

순수 HTML, CSS, JavaScript만으로 만든 **반응형 개인 포트폴리오 웹사이트**입니다.
외부 프레임워크·라이브러리 없이 **"사용자 이벤트 → 상태(STATE) 변경 → DOM 업데이트"** 흐름을 직접 구현했고, GitHub API를 연동해 내 저장소를 Projects 섹션에 동적으로 렌더링합니다.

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
  - [7-4. 중앙 STATE와 렌더링 흐름](#7-4-중앙-state와-렌더링-흐름)
  - [7-5. 비동기 처리](#7-5-비동기-처리)
  - [7-6. 접근성과 성능](#7-6-접근성과-성능)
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
- **JavaScript (ES6+)**: 중앙 STATE 객체, DOM 조작, 이벤트 처리(이벤트 위임), 화살표 함수, 템플릿 리터럴, 구조분해 할당, 배열 메서드(`map`, `filter`, `forEach`), `fetch`, `async/await`, `AbortController`, `localStorage`, `sessionStorage`, `IntersectionObserver`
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

| 기능 | 동작 | 관련 STATE | 사용한 코드 |
|---|---|---|---|
| 햄버거 메뉴 | 클릭하면 열리고 다시 클릭하면 닫힘. 메뉴 링크·바깥 영역 클릭, `Escape` 키, 768px 이상으로 확대할 때도 닫힘. 열면 첫 메뉴로 포커스 이동, 닫으면 햄버거로 포커스 복원, 열려 있는 동안 `Tab`은 헤더 안에서 순환 | `isNavOpen` | `classList.toggle('active', ...)`, `focus()` |
| 부드러운 스크롤 | 내비게이션 클릭 시 해당 섹션으로 부드럽게 이동 | - | CSS `scroll-behavior: smooth` |
| 스크롤 탑 버튼 | 일정 이상 스크롤하면 나타나고, 클릭하면 맨 위로 이동 | `showScrollTop` | `window.scrollTo({ top: 0, behavior: 'smooth' })` |
| 헤더 배경 변경 | 일정 이상 스크롤하면 헤더 배경이 바뀜 | `isScrolled` | `header.classList.toggle('scrolled', ...)` |
| 다크 모드 | 토글 버튼으로 테마 전환, 전환 시 하단에 안내 토스트 표시 | `theme`, `toast` | `document.documentElement.dataset.theme`, `[data-theme="dark"]` |
| 스크롤 애니메이션 | 섹션이 화면에 들어오면 나타남 | - (일회성 연출) | `IntersectionObserver`, `classList.add('show')` |

### 4-3. GitHub API 연동

- `fetch`와 `async/await`로 GitHub API(`https://api.github.com/users/{아이디}/repos`)를 호출합니다.
- 응답 데이터를 `map()`으로 카드 HTML로 변환해 Projects 섹션에 렌더링합니다.
- 카드는 6개씩 표시하고 **더 보기** 버튼으로 이어서 보여줍니다. (페이징)
- 받아온 목록은 `sessionStorage`에 10분간 캐시해, 새로고침이 잦아도 API 요청 횟수를 아낍니다. (**다시 시도** 버튼은 캐시를 무시하고 새로 요청)
- 요청이 10초 안에 끝나지 않으면 `AbortController`로 중단하고 에러 상태로 전환합니다.
- 상태별 UI를 표시합니다.

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너와 "로딩 중..." |
| 성공 | 저장소 카드 목록 (Grid) |
| 에러 | "프로젝트를 불러올 수 없습니다." + 원인 안내 + **다시 시도** 버튼 |
| 빈 데이터 | "표시할 프로젝트가 없습니다." |

에러 원인 안내는 상황별로 다릅니다.

| 상황 | 안내 문구 |
|---|---|
| 요청 한도 초과 (HTTP 403) | GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요. |
| 계정 없음 (HTTP 404) | GitHub 사용자 정보를 찾을 수 없습니다. 계정명을 확인해주세요. |
| 네트워크 오류 | 네트워크 연결을 확인해주세요. |
| 시간 초과 | 응답 시간이 초과되었습니다. 잠시 후 다시 시도해주세요. |

> GitHub API는 인증 없이 호출하면 시간당 60회로 제한됩니다.

### 4-4. 문의 폼 유효성 검사

- 이름, 이메일, 메시지 필수값을 검증합니다. (빈 필드 제출 불가)
- 이메일은 비어 있을 때와 형식이 틀릴 때 서로 다른 문구를 보여줍니다.
- 에러 메시지를 각 입력 필드 바로 아래에 표시하고, `aria-describedby`로 입력 필드와 연결합니다.
- 제출 시 `event.preventDefault()`로 기본 동작을 막고, 검증에 실패하면 첫 번째 오류 필드로 포커스를 이동합니다.

### 4-5. 상태 유지

- 다크 모드 설정을 `localStorage`에 저장해, 새로고침 후에도 유지됩니다.

## 5. 기준값

- 맨 위로 버튼: 스크롤 300px 이상
- 헤더 배경 변경: 스크롤 60px 이상
- 스크롤 애니메이션 threshold: 0.2
- 모바일 내비게이션(햄버거): 뷰포트 너비 768px 미만
- 반응형 브레이크포인트: 768px(태블릿), 1024px(데스크톱)
- 타이핑 효과 속도: 글자당 90ms (삭제 시 45ms)
- 프로젝트 카드 표시 단위: 6개 (더 보기 클릭 시 6개씩 추가)
- GitHub API 요청 제한 시간: 10초
- 저장소 목록 캐시 유지 시간: 10분
- 테마 전환 토스트 표시 시간: 1.8초

모든 기준값은 `js/main.js` 상단의 `CONFIG` 객체에서 수정할 수 있습니다.

```js
const CONFIG = {
  githubUsername: 'sosohappy79',
  headerScrollY: 60,        // 헤더 배경 변경 기준 (px)
  scrollTopY: 300,          // 스크롤 탑 버튼 표시 기준 (px)
  revealThreshold: 0.2,     // 스크롤 애니메이션 threshold
  typingSpeed: 90,          // 타이핑 속도 (ms)
  pageSize: 6,              // 프로젝트 카드 한 번에 표시할 개수
  requestTimeout: 10000,    // GitHub API 요청 제한 시간 (ms)
  cacheTTL: 10 * 60 * 1000, // 저장소 목록 캐시 유지 시간 (10분)
  toastDuration: 1800       // 테마 전환 안내 표시 시간 (ms)
};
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

`header`/`nav`/`main`/`section`/`article`/`footer`로 문서의 의미와 구조를 나눴습니다.

**section과 article을 고른 기준**

- `section`: 제목(`h2`)이 있는 **주제별 묶음**. 페이지의 큰 구획입니다. (Hero, About, Skills, Projects, Contact)
- `article`: 그 자체로 떼어내 다른 곳에 놓아도 의미가 통하는 **독립적인 콘텐츠**. (자기소개 글, 스킬 카드, 프로젝트 카드)

```html
<!-- 주제별 묶음 → section, 제목과 aria-labelledby로 연결 -->
<section class="section skills" id="skills" aria-labelledby="skills-title">
  <h2 id="skills-title">Skills</h2>
  <ul>
    <li>
      <!-- 카드 하나가 독립적인 내용 → article -->
      <article class="skill-card">
        <h3>JavaScript</h3>
        <p>DOM 조작, 이벤트, 비동기 처리</p>
      </article>
    </li>
  </ul>
</section>
```

폼의 모든 입력 요소에는 `label`을 `for`-`id`로 연결했고, 이미지에는 모두 의미 있는 `alt`를 지정했습니다.

### 7-2. Flexbox와 Grid 선택 기준

- **Flexbox (1차원 정렬)**: 로고·메뉴·버튼이 한 줄에 놓이는 내비게이션, 버튼 묶음, 필터, 푸터처럼 한 방향으로 나열하고 정렬하는 곳에 사용했습니다.
- **Grid (2차원 배치)**: 프로젝트 카드처럼 행과 열이 함께 있는 곳에 `repeat(auto-fit, minmax(...))`를 사용해, 미디어 쿼리 없이도 화면 너비에 따라 열 수가 자동으로 바뀌게 했습니다. Hero·About·Skills·폼도 열/행 구분이 필요해 Grid로 구성했습니다.

각 레이아웃 규칙 위에는 `css/style.css`에 선택 이유를 주석으로 남겼습니다.

### 7-3. DOM 선택과 이벤트 연결

`querySelector`/`querySelectorAll`로 요소를 선택하고 `addEventListener`로 `click`, `submit`, `scroll`, `input` 이벤트를 연결했습니다. HTML에는 `onclick` 속성과 인라인 스타일을 쓰지 않았습니다.

**이벤트 위임을 쓴 이유**: 언어 필터 버튼은 API 응답을 받은 뒤 JS가 동적으로 만들고 다시 만들기도 합니다. 버튼마다 리스너를 다는 대신 부모(`#project-filter`) 하나에서 `event.target.closest('[data-language]')`로 클릭을 처리하면, 나중에 생긴 버튼도 자동으로 처리되고 리스너 수도 하나로 유지됩니다.

### 7-4. 중앙 STATE와 렌더링 흐름

화면에 영향을 주는 상태를 흩어진 변수가 아니라 **하나의 `STATE` 객체**에 모았습니다.

```js
const STATE = {
  theme: 'light',          // 'light' | 'dark'
  toast: '',               // 테마 전환 안내 문구
  isNavOpen: false,        // 모바일 메뉴 열림 여부
  isScrolled: false,       // 헤더 배경 변경 여부
  showScrollTop: false,    // 스크롤 탑 버튼 표시 여부
  projects: {
    status: 'loading',     // 'loading' | 'success' | 'error' | 'empty'
    repositories: [],
    selectedLanguage: 'All',
    visibleCount: 6,
    errorMessage: ''
  },
  form: {
    status: 'idle',        // 'idle' | 'submitting'
    errors: { name: '', email: '', message: '' },
    feedback: '',
    feedbackType: ''       // '' | 'success' | 'error' | 'info'
  }
};
```

**상태 변경 규칙**

1. 상태는 `setState()`로만 바꿉니다. (`STATE`를 직접 수정하지 않음)
2. `setState()`는 바뀐 키에 연결된 `render` 함수를 자동으로 한 번씩 호출합니다. (재렌더 트리거)
3. `render` 함수는 `STATE`를 읽어 DOM만 갱신하며, 상태를 바꾸지 않습니다.
4. 중첩 상태(`projects`, `form`)는 새 객체로 교체합니다. (`setProjects`, `setForm`)
5. `localStorage` 저장처럼 화면과 무관한 부수 효과는 이벤트 핸들러에서 처리합니다.

```js
// 상태를 바꾸는 유일한 통로
const setState = (patch) => {
  const changedKeys = Object.keys(patch);

  Object.assign(STATE, patch);                       // 1) 상태 변경

  new Set(changedKeys.map((key) => RENDERERS[key]).filter(Boolean))
    .forEach((render) => render());                  // 2) 바뀐 키의 render 호출
};

// 상태 키 → render 함수 연결 (재렌더 트리거 표)
Object.assign(RENDERERS, {
  theme: renderTheme,
  toast: renderToast,
  isNavOpen: renderNav,
  isScrolled: renderScroll,
  showScrollTop: renderScroll,
  projects: renderProjects,
  form: renderForm
});
```

**이벤트 → 상태 → 화면 흐름**

| 기능 | 이벤트 | 바뀌는 STATE | 화면 업데이트 (render) |
|---|---|---|---|
| 다크 모드 | 토글 버튼 click | `theme`, `toast` | `renderTheme`: `data-theme` 변경으로 전체 스타일 전환, 아이콘·`aria-label` 갱신 / `renderToast`: 안내 토스트 |
| 모바일 메뉴 | 햄버거 click, `Escape`, 바깥 클릭, resize | `isNavOpen` | `renderNav`: 메뉴·햄버거 `active`, `aria-expanded` |
| 스크롤 UI | scroll | `isScrolled`, `showScrollTop` | `renderScroll`: 헤더 배경, 스크롤 탑 버튼 표시 |
| GitHub 프로젝트 | 페이지 로드, 다시 시도 click | `projects.status`, `repositories` | `renderProjects`: 로딩/성공/에러/빈 영역 전환, 카드 렌더링 |
| 언어 필터 | 필터 버튼 click | `projects.selectedLanguage`, `visibleCount` | `renderProjects`: 조건에 맞는 카드만 다시 렌더링 |
| 더 보기 | 더 보기 click | `projects.visibleCount` | `renderProjects`: 카드 6개 추가 |
| 폼 검증·전송 | input, blur, submit | `form.errors`, `status`, `feedback` | `renderForm`: 에러 메시지, `aria-invalid`, 전송 버튼 상태, 결과 메시지 |

`IntersectionObserver` 스크롤 애니메이션과 타이핑 효과는 앱 로직과 무관한 **일회성 연출**이라 `STATE`에 넣지 않았습니다.

**디버깅**: 주소 뒤에 `?debug`를 붙이면(예: `.../Projects_05/?debug`) 상태가 바뀔 때마다 콘솔에 `[STATE]` 로그가 출력되고, 콘솔에서 `window.__STATE__`로 현재 상태를 확인할 수 있습니다.

### 7-5. 비동기 처리

`fetch`로 GitHub API를 호출하고 `try/catch`로 오류를 처리합니다. 요청 시작 시 `setProjects({ status: 'loading' })`, 성공하면 `success`(데이터가 없으면 `empty`), 실패하면 `error`로 상태를 바꾸고, `renderProjects`가 상태에 맞는 화면을 보여줍니다.

- **시간 제한**: `AbortController`와 `setTimeout`으로 10초 안에 응답이 없으면 요청을 중단합니다.
- **중복 요청 방지**: 새 요청이 시작되면 이전 요청을 취소합니다.
- **캐시**: 성공한 응답은 `sessionStorage`에 저장해 10분 동안 재사용합니다. (필요한 필드만 저장)
- **포크 제외**: `data.filter((repository) => !repository.fork)`

### 7-6. 접근성과 성능

- **포커스 관리**: 모바일 메뉴를 열면 첫 메뉴 링크로 포커스를 옮기고, 닫으면 햄버거 버튼으로 되돌립니다. 열려 있는 동안 `Tab`은 헤더 안에서 순환합니다.
- **폼 접근성**: 에러 문구는 `role="alert"`와 `aria-describedby`로 입력 필드와 연결하고, 같은 문구는 다시 쓰지 않아 스크린리더가 중복 낭독하지 않게 했습니다.
- **모션 최소화**: `prefers-reduced-motion` 설정이면 애니메이션을 줄이고, 타이핑 효과는 첫 문구만 고정 표시합니다.
- **이미지 로딩**: 첫 화면 아래 이미지(`about.png`, `profile.png`)는 `loading="lazy"`와 `decoding="async"`로 지연 로딩하고, 첫 화면에 보이는 Hero 배경 이미지는 `<link rel="preload">`로 먼저 불러옵니다.
- **테마 전환 피드백**: 배경·글자색에 transition을 적용하고, 전환 직후 토스트로 현재 모드를 알려줍니다.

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
| 버튼 클릭 처리 | `event.target.closest('[data-language]')`, `dataset.language`, `setProjects(...)` |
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
const getFilteredRepositories = () => {
  const { repositories, selectedLanguage } = STATE.projects;

  return selectedLanguage === 'All'
    ? repositories
    : repositories.filter((repository) => repository.language === selectedLanguage);
};

// 3) 필터 버튼 클릭 → 상태 변경 → renderProjects가 다시 렌더링
projectFilter.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-language]');
  if (!filterButton) return;

  setProjects({
    selectedLanguage: filterButton.dataset.language,
    visibleCount: CONFIG.pageSize
  });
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
| 모션 최소화 | `matchMedia('(prefers-reduced-motion: reduce)')`이면 첫 문구만 표시 |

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
| 성공 처리 | `contactForm.reset()`, `setForm({ feedback, feedbackType: 'success' })` |
| 실패 처리 | `try/catch`, `setForm({ feedback, feedbackType: 'error' })` |
| 중복 제출 방지 | `status: 'submitting'` → `submitButton.disabled = true`, 완료 시 `'idle'`로 복구 |

```js
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  // ... 필수값·이메일 형식 검증 통과 후

  setForm({ status: 'submitting', feedback: '', feedbackType: '' });

  try {
    const response = await fetch(formAction, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) throw new Error('메시지 전송에 실패했습니다.');

    contactForm.reset();
    setForm({
      status: 'idle',
      feedback: '메시지가 성공적으로 전송되었습니다. 감사합니다!',
      feedbackType: 'success'
    });
  } catch (error) {
    setForm({ status: 'idle', feedback: error.message, feedbackType: 'error' });
  }
});
```

### 10-4. 시스템 다크 모드 감지

저장된 테마가 없으면 OS의 다크 모드 설정(`prefers-color-scheme`)을 따릅니다. 사용자가 직접 선택해 저장한 테마가 있으면 그 설정이 우선합니다.

| 단계 | 사용한 코드 |
|---|---|
| 시스템 설정 감지 | `window.matchMedia('(prefers-color-scheme: dark)')`, `.matches` |
| 초기 테마 결정 | `STATE.theme = readSavedTheme() ?? (systemDarkMode.matches ? 'dark' : 'light')` |
| 시스템 설정 변경 감지 | `systemDarkMode.addEventListener('change', ...)` |
| 테마 적용 | `setState({ theme })` → `renderTheme` → `document.documentElement.dataset.theme` |

```js
const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

const STATE = {
  // 저장값 우선, 없으면 시스템 설정
  theme: readSavedTheme() ?? (systemDarkMode.matches ? 'dark' : 'light'),
  // ...
};

// 저장된 테마가 없을 때만 OS 설정 변경을 실시간 반영
systemDarkMode.addEventListener('change', (event) => {
  if (readSavedTheme() === null) {
    setState({ theme: event.matches ? 'dark' : 'light' });
  }
});
```
