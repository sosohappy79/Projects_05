/* =========================================================
   Portfolio JavaScript
   Pure JavaScript (ES6+) / Vanilla JS

   상태 관리 규칙 (이벤트 → 상태 변경 → 화면 업데이트)
   1. 화면에 영향을 주는 상태는 모두 STATE 객체 하나에 모읍니다.
   2. STATE는 setState()로만 바꿉니다. (직접 수정 금지)
   3. setState()는 바뀐 키에 연결된 render 함수를 자동 호출합니다. (재렌더 트리거)
   4. render 함수는 STATE를 읽어 DOM만 갱신합니다. (상태를 바꾸지 않음)
   5. 중첩 상태(projects, form)는 새 객체로 교체합니다. (불변 갱신)
   6. 저장(localStorage) 같은 부수 효과는 이벤트 핸들러에서 처리합니다.
   * 디버깅: 주소 뒤에 ?debug 를 붙이면 상태 변경 로그가 콘솔에 출력됩니다.
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. 공통 도우미 및 설정
--------------------------------------------------------- */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const CONFIG = {
  githubUsername: 'sosohappy79',
  headerScrollY: 60,        // 헤더 배경 변경 기준 (px)
  scrollTopY: 300,          // 스크롤 탑 버튼 표시 기준 (px)
  revealThreshold: 0.2,     // 스크롤 애니메이션 threshold
  typingSpeed: 90,          // 타이핑 속도 (ms)
  pageSize: 6,              // 프로젝트 카드 한 번에 표시할 개수
  requestTimeout: 10000,    // GitHub API 요청 제한 시간 (ms)
  cacheTTL: 10 * 60 * 1000, // 저장소 목록 캐시 유지 시간 (10분)
  toastDuration: 1800,      // 테마 전환 안내 표시 시간 (ms)
  typingTexts: [
    '새로운 것을 배우고 만드는 일을 좋아합니다.',
    'HTML, CSS, JavaScript를 공부하고 있습니다.',
    '꾸준히 성장하는 웹 개발자가 되겠습니다.'
  ]
};

const DEBUG = new URLSearchParams(window.location.search).has('debug');

const THEME_STORAGE_KEY = 'soyoung-portfolio-theme';
const REPO_CACHE_KEY = `soyoung-portfolio-repos:${CONFIG.githubUsername}`;
const DEFAULT_ERROR_MESSAGE = '프로젝트를 불러올 수 없습니다.';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ---------------------------------------------------------
   2. DOM 요소
--------------------------------------------------------- */
const header = $('#header');
const scrollTopButton = $('#scroll-top');
const hamburger = $('#hamburger');
const navMenu = $('#nav-menu');
const navLinks = $$('.nav__link');
const themeToggle = $('#theme-toggle');
const toast = $('#toast');
const typingElement = $('#typing-text');

const projectsGrid = $('#projects-grid');
const projectsLoading = $('#projects-loading');
const projectsError = $('#projects-error');
const projectsErrorMessage = $('#projects-error-message');
const projectsEmpty = $('#projects-empty');
const projectsMore = $('#projects-more');
const loadMoreButton = $('#load-more-btn');
const projectFilter = $('#project-filter');
const retryButton = $('#retry-btn');

const contactForm = $('#contact-form');
const submitButton = $('#submit-btn');
const formFeedback = $('#form-feedback');
const formInputs = {
  name: $('#name'),
  email: $('#email'),
  message: $('#message')
};
const formErrorElements = {
  name: $('#name-error'),
  email: $('#email-error'),
  message: $('#message-error')
};
const SUBMIT_LABEL = submitButton?.textContent.trim() || 'Send';

/* ---------------------------------------------------------
   3. STATE (중앙 상태 객체) + setState (변경 규칙)
--------------------------------------------------------- */
const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

const readSavedTheme = () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : null;
  } catch (error) {
    console.warn('테마 설정을 불러오지 못했습니다.', error);
    return null;
  }
};

const STATE = {
  theme: readSavedTheme() ?? (systemDarkMode.matches ? 'dark' : 'light'),
  toast: '',               // 테마 전환 안내 문구 (빈 문자열이면 숨김)
  isNavOpen: false,        // 모바일 메뉴 열림 여부
  isScrolled: false,       // 헤더 배경 변경 여부 (scrollY >= headerScrollY)
  showScrollTop: false,    // 스크롤 탑 버튼 표시 여부 (scrollY >= scrollTopY)
  projects: {
    status: 'loading',     // 'loading' | 'success' | 'error' | 'empty'
    repositories: [],
    selectedLanguage: 'All',
    visibleCount: CONFIG.pageSize,
    errorMessage: ''
  },
  form: {
    status: 'idle',        // 'idle' | 'submitting'
    errors: { name: '', email: '', message: '' },
    feedback: '',
    feedbackType: ''       // '' | 'success' | 'error' | 'info'
  }
};

// 상태 키 → render 함수 연결 (아래 각 기능 구역에서 정의한 뒤 마지막에 채움)
const RENDERERS = {};

/**
 * 상태를 바꾸는 유일한 통로.
 * 1) STATE에 변경 내용을 반영하고
 * 2) 바뀐 키에 연결된 render 함수를 한 번씩만 호출합니다.
 */
const setState = (patch) => {
  const changedKeys = Object.keys(patch);

  Object.assign(STATE, patch);

  if (DEBUG) {
    console.log('[STATE]', changedKeys.join(', '), patch);
  }

  new Set(changedKeys.map((key) => RENDERERS[key]).filter(Boolean))
    .forEach((render) => render());
};

// 중첩 상태는 새 객체로 교체해서 갱신
const setProjects = (patch) => setState({ projects: { ...STATE.projects, ...patch } });
const setForm = (patch) => setState({ form: { ...STATE.form, ...patch } });

if (DEBUG) window.__STATE__ = STATE;

/* ---------------------------------------------------------
   4. 다크 모드 (theme)
   - 우선순위: 저장된 테마 > OS 테마
--------------------------------------------------------- */
const renderTheme = () => {
  const isDark = STATE.theme === 'dark';

  document.documentElement.dataset.theme = STATE.theme;

  if (!themeToggle) return;

  const icon = $('i', themeToggle);

  if (icon) {
    icon.classList.toggle('fa-moon', !isDark);
    icon.classList.toggle('fa-sun', isDark);
  }

  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  themeToggle.setAttribute('aria-pressed', String(isDark));
};

const renderToast = () => {
  if (!toast) return;

  toast.textContent = STATE.toast;
  toast.classList.toggle('show', STATE.toast !== '');
};

let toastTimerId = null;

themeToggle?.addEventListener('click', () => {
  const nextTheme = STATE.theme === 'dark' ? 'light' : 'dark';

  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme); // 부수 효과: 핸들러에서 저장
  } catch (error) {
    console.warn('테마 설정을 저장하지 못했습니다.', error);
  }

  setState({
    theme: nextTheme,
    toast: nextTheme === 'dark' ? '다크 모드로 전환했어요' : '라이트 모드로 전환했어요'
  });

  window.clearTimeout(toastTimerId);
  toastTimerId = window.setTimeout(() => setState({ toast: '' }), CONFIG.toastDuration);
});

// 사용자가 직접 테마를 저장하지 않은 경우에만 OS 테마 변경을 반영
systemDarkMode.addEventListener?.('change', (event) => {
  if (readSavedTheme() === null) {
    setState({ theme: event.matches ? 'dark' : 'light' });
  }
});

/* ---------------------------------------------------------
   5. 모바일 내비게이션 (isNavOpen)
   - 포커스 정책: 열리면 첫 메뉴로 이동, 닫히면 햄버거로 복원,
     열린 동안 Tab 이동은 헤더 안에서 순환
--------------------------------------------------------- */
const renderNav = () => {
  if (!hamburger || !navMenu) return;

  hamburger.classList.toggle('active', STATE.isNavOpen);
  navMenu.classList.toggle('active', STATE.isNavOpen);
  hamburger.setAttribute('aria-expanded', String(STATE.isNavOpen));
  hamburger.setAttribute('aria-label', STATE.isNavOpen ? '메뉴 닫기' : '메뉴 열기');
};

const openNavigation = () => {
  setState({ isNavOpen: true });
  navLinks[0]?.focus(); // 첫 포커스: 첫 번째 메뉴 링크
};

const closeNavigation = ({ restoreFocus = false } = {}) => {
  if (!STATE.isNavOpen) return;

  setState({ isNavOpen: false });

  if (restoreFocus) hamburger?.focus(); // 포커스 복원: 햄버거 버튼
};

const trapFocusInHeader = (event) => {
  const focusable = $$('a[href], button:not([disabled])', header)
    .filter((element) => element.offsetParent !== null);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (!first || !last) return;

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
};

hamburger?.addEventListener('click', () => {
  if (STATE.isNavOpen) {
    closeNavigation({ restoreFocus: true });
  } else {
    openNavigation();
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => closeNavigation());
});

document.addEventListener('click', (event) => {
  if (
    STATE.isNavOpen &&
    !navMenu?.contains(event.target) &&
    !hamburger?.contains(event.target)
  ) {
    closeNavigation();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeNavigation({ restoreFocus: true });
  } else if (event.key === 'Tab' && STATE.isNavOpen) {
    trapFocusInHeader(event);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeNavigation();
});

/* ---------------------------------------------------------
   6. 스크롤 UI (isScrolled, showScrollTop)
--------------------------------------------------------- */
const renderScroll = () => {
  header?.classList.toggle('scrolled', STATE.isScrolled);

  if (scrollTopButton) {
    scrollTopButton.hidden = !STATE.showScrollTop;
  }
};

const syncScrollState = () => {
  const isScrolled = window.scrollY >= CONFIG.headerScrollY;
  const showScrollTop = window.scrollY >= CONFIG.scrollTopY;

  // 값이 바뀔 때만 상태 변경 (스크롤마다 불필요한 렌더링 방지)
  if (isScrolled !== STATE.isScrolled || showScrollTop !== STATE.showScrollTop) {
    setState({ isScrolled, showScrollTop });
  }
};

window.addEventListener('scroll', syncScrollState, { passive: true });

scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------------------------------------------------------
   7. GitHub 프로젝트 (projects)
   - loading / success / error / empty 상태
   - map()으로 카드 렌더링, filter()로 언어별 필터링
   - 더 보기(페이징), sessionStorage 캐시, 요청 제한 시간
--------------------------------------------------------- */
// API에서 가져온 문자열이 HTML로 해석되지 않도록 이스케이프
const escapeHTML = (value) => {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
};

const escapeAttribute = (value) => escapeHTML(value);

const createProjectCard = (repository) => {
  // 객체 구조분해 할당으로 API 응답에서 필요한 값 추출
  const {
    name,
    description: repoDescription,
    language: repoLanguage,
    updated_at: updatedAt,
    stargazers_count: stars,
    forks_count: forks,
    html_url: htmlUrl
  } = repository;

  const description = repoDescription || '프로젝트 설명이 없습니다.';
  const language = repoLanguage || '언어 정보 없음';
  const updatedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('ko-KR')
    : '날짜 정보 없음';

  return `
    <article class="project-card">
      <h3 class="project-card__title">${escapeHTML(name)}</h3>
      <p class="project-card__desc">${escapeHTML(description)}</p>
      <ul class="project-card__meta">
        <li>${escapeHTML(language)}</li>
        <li>★ ${Number(stars) || 0}</li>
        <li>Fork ${Number(forks) || 0}</li>
        <li>업데이트 ${escapeHTML(updatedDate)}</li>
      </ul>
      <a
        href="${escapeAttribute(htmlUrl)}"
        class="project-card__link"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${escapeAttribute(name)} GitHub 저장소 새 창에서 보기"
      >GitHub 보기</a>
    </article>
  `;
};

const getFilteredRepositories = () => {
  const { repositories, selectedLanguage } = STATE.projects;

  return selectedLanguage === 'All'
    ? repositories
    : repositories.filter((repository) => repository.language === selectedLanguage);
};

let renderedFilterSource = null; // 필터 버튼을 마지막으로 만든 저장소 목록

const renderProjectFilters = () => {
  if (!projectFilter) return;

  const { repositories, selectedLanguage } = STATE.projects;

  // 저장소 목록이 바뀐 경우에만 버튼을 새로 만들어 포커스가 유지되게 함
  if (renderedFilterSource !== repositories) {
    const languages = [
      'All',
      ...new Set(
        repositories
          .map((repository) => repository.language)
          .filter(Boolean)
          .sort((a, b) => a.localeCompare(b))
      )
    ];

    projectFilter.innerHTML = languages.map((language) => `
      <button
        type="button"
        class="filter__btn"
        data-language="${escapeAttribute(language)}"
      >${escapeHTML(language)}</button>
    `).join('');

    renderedFilterSource = repositories;
  }

  $$('.filter__btn', projectFilter).forEach((button) => {
    const isSelected = button.dataset.language === selectedLanguage;

    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
};

const renderProjects = () => {
  if (!projectsGrid) return;

  const { status, visibleCount, errorMessage } = STATE.projects;
  const filteredRepositories = getFilteredRepositories();

  // 성공이어도 보여줄 카드가 없으면 빈 상태로 표시
  const view = status === 'success' && filteredRepositories.length === 0 ? 'empty' : status;

  if (projectsLoading) projectsLoading.hidden = view !== 'loading';
  if (projectsError) projectsError.hidden = view !== 'error';
  if (projectsEmpty) projectsEmpty.hidden = view !== 'empty';
  projectsGrid.hidden = view !== 'success';

  if (projectsErrorMessage) {
    projectsErrorMessage.textContent = errorMessage || DEFAULT_ERROR_MESSAGE;
  }

  renderProjectFilters();

  if (view === 'success') {
    projectsGrid.innerHTML = filteredRepositories
      .slice(0, visibleCount)
      .map((repository) => createProjectCard(repository))
      .join('');
  }

  if (projectsMore) {
    projectsMore.hidden = !(view === 'success' && filteredRepositories.length > visibleCount);
  }
};

// 필요한 필드만 남겨 상태와 캐시를 가볍게 유지
const pickRepositoryFields = ({
  name,
  description,
  language,
  updated_at,
  stargazers_count,
  forks_count,
  html_url
}) => ({ name, description, language, updated_at, stargazers_count, forks_count, html_url });

const readRepositoryCache = () => {
  try {
    const raw = sessionStorage.getItem(REPO_CACHE_KEY);

    if (!raw) return null;

    const { savedAt, repositories } = JSON.parse(raw);
    const isFresh = Date.now() - savedAt < CONFIG.cacheTTL;

    return isFresh && Array.isArray(repositories) ? repositories : null;
  } catch (error) {
    console.warn('저장소 캐시를 읽지 못했습니다.', error);
    return null;
  }
};

const writeRepositoryCache = (repositories) => {
  try {
    sessionStorage.setItem(
      REPO_CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), repositories })
    );
  } catch (error) {
    console.warn('저장소 캐시를 저장하지 못했습니다.', error);
  }
};

const applyRepositories = (repositories) => {
  setProjects({
    status: repositories.length === 0 ? 'empty' : 'success',
    repositories,
    selectedLanguage: 'All',
    visibleCount: CONFIG.pageSize,
    errorMessage: ''
  });
};

const getErrorDetail = (error, timedOut) => {
  if (timedOut) return '응답 시간이 초과되었습니다. 잠시 후 다시 시도해주세요.';
  if (error.name === 'TypeError') return '네트워크 연결을 확인해주세요.';

  return error.message || '잠시 후 다시 시도해주세요.';
};

let projectRequestController = null;

const loadProjects = async ({ force = false } = {}) => {
  if (!projectsGrid) return;

  // 최근에 받은 목록이 있으면 재사용 (요청 한도 60회/시간 절약)
  if (!force) {
    const cachedRepositories = readRepositoryCache();

    if (cachedRepositories) {
      applyRepositories(cachedRepositories);
      return;
    }
  }

  // 이전 요청이 진행 중이면 취소
  projectRequestController?.abort();

  const controller = new AbortController();
  let timedOut = false;

  projectRequestController = controller;

  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, CONFIG.requestTimeout);

  setProjects({ status: 'loading', errorMessage: '' });

  try {
    const apiURL = `https://api.github.com/users/${encodeURIComponent(CONFIG.githubUsername)}/repos?sort=updated&direction=desc&per_page=100`;

    const response = await fetch(apiURL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal
    });

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
      }

      if (response.status === 404) {
        throw new Error('GitHub 사용자 정보를 찾을 수 없습니다. 계정명을 확인해주세요.');
      }

      throw new Error(`GitHub API 오류가 발생했습니다. (HTTP ${response.status})`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('프로젝트 데이터 형식이 올바르지 않습니다.');
    }

    const repositories = data
      .filter((repository) => !repository.fork) // 포크한 저장소 제외
      .map(pickRepositoryFields);

    writeRepositoryCache(repositories);
    applyRepositories(repositories);
  } catch (error) {
    // 새 요청으로 대체되어 취소된 경우에는 아무것도 하지 않음
    if (error.name === 'AbortError' && !timedOut) return;

    console.error('GitHub 프로젝트 로딩 오류:', error);

    setProjects({
      status: 'error',
      errorMessage: `${DEFAULT_ERROR_MESSAGE} ${getErrorDetail(error, timedOut)}`
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
};

// 이벤트 위임: 필터 버튼은 JS가 동적으로 만들고 다시 만들기도 하므로,
// 버튼마다 리스너를 달지 않고 부모 하나에서 클릭을 처리합니다.
projectFilter?.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-language]');

  if (!filterButton) return;

  setProjects({
    selectedLanguage: filterButton.dataset.language,
    visibleCount: CONFIG.pageSize
  });
});

loadMoreButton?.addEventListener('click', () => {
  setProjects({ visibleCount: STATE.projects.visibleCount + CONFIG.pageSize });
});

retryButton?.addEventListener('click', () => loadProjects({ force: true }));

/* ---------------------------------------------------------
   8. 문의 폼 (form)
   - 필수값 및 이메일 형식 검사 (입력값 자체는 DOM, 검사 결과는 STATE)
   - Formspree 주소 설정 시 실제 전송
--------------------------------------------------------- */
const FORM_RULES = {
  name: (value) => (value.trim() === '' ? '이름을 입력해주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해주세요.';
    if (!EMAIL_PATTERN.test(value.trim())) {
      return '올바른 이메일 주소를 입력해주세요. 예) example@email.com';
    }
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해주세요.' : '')
};

const FORM_FIELD_NAMES = Object.keys(FORM_RULES);

const validateField = (name) => FORM_RULES[name](formInputs[name]?.value ?? '');

const renderForm = () => {
  const { status, errors, feedback, feedbackType } = STATE.form;

  FORM_FIELD_NAMES.forEach((name) => {
    const errorElement = formErrorElements[name];
    const message = errors[name];

    // 같은 문구를 다시 쓰면 스크린리더가 중복 낭독할 수 있어 바뀔 때만 갱신
    if (errorElement && errorElement.textContent !== message) {
      errorElement.textContent = message;
    }

    formInputs[name]?.setAttribute('aria-invalid', String(message !== ''));
  });

  if (formFeedback) {
    if (formFeedback.textContent !== feedback) formFeedback.textContent = feedback;
    formFeedback.classList.toggle('is-error', feedbackType === 'error');
  }

  if (submitButton) {
    submitButton.disabled = status === 'submitting';
    submitButton.textContent = status === 'submitting' ? '전송 중...' : SUBMIT_LABEL;
  }
};

FORM_FIELD_NAMES.forEach((name) => {
  const input = formInputs[name];

  input?.addEventListener('input', () => {
    setForm({
      errors: { ...STATE.form.errors, [name]: validateField(name) },
      feedback: '',
      feedbackType: ''
    });
  });

  input?.addEventListener('blur', () => {
    setForm({ errors: { ...STATE.form.errors, [name]: validateField(name) } });
  });
});

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const errors = Object.fromEntries(
    FORM_FIELD_NAMES.map((name) => [name, validateField(name)])
  );
  const firstInvalidName = FORM_FIELD_NAMES.find((name) => errors[name] !== '');

  if (firstInvalidName) {
    setForm({ errors, feedback: '입력 내용을 확인해주세요.', feedbackType: 'error' });
    formInputs[firstInvalidName]?.focus();
    return;
  }

  const formAction = contactForm.getAttribute('action') || '';
  const isFormspreeConfigured =
    /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(formAction) &&
    !formAction.includes('YOUR_FORM_ID');

  if (!isFormspreeConfigured) {
    setForm({
      errors,
      feedback: '입력이 완료되었습니다. 실제 이메일 전송을 위해 Formspree 주소를 설정해주세요.',
      feedbackType: 'info'
    });
    return;
  }

  setForm({ errors, status: 'submitting', feedback: '', feedbackType: '' });

  try {
    const response = await fetch(formAction, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error('메시지 전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
    }

    contactForm.reset(); // 부수 효과: 입력값 비우기
    setForm({
      status: 'idle',
      errors: { name: '', email: '', message: '' },
      feedback: '메시지가 성공적으로 전송되었습니다. 감사합니다!',
      feedbackType: 'success'
    });
  } catch (error) {
    console.error('문의 폼 전송 오류:', error);

    setForm({
      status: 'idle',
      feedback: error.name === 'TypeError'
        ? '네트워크 연결을 확인한 뒤 다시 시도해주세요.'
        : error.message || '전송 중 오류가 발생했습니다. 다시 시도해주세요.',
      feedbackType: 'error'
    });
  }
});

/* ---------------------------------------------------------
   9. 상태 키 ↔ render 함수 연결 (재렌더 트리거)
--------------------------------------------------------- */
Object.assign(RENDERERS, {
  theme: renderTheme,
  toast: renderToast,
  isNavOpen: renderNav,
  isScrolled: renderScroll,
  showScrollTop: renderScroll,
  projects: renderProjects,
  form: renderForm
});

/* ---------------------------------------------------------
   10. 일회성 시각 효과 (STATE에 넣지 않음: 앱 로직과 무관한 연출)
--------------------------------------------------------- */
// 타이핑 효과
const startTypingEffect = (element, messages, speed = 90) => {
  if (!element || messages.length === 0) return;

  // 모션 최소화 설정이면 첫 문구만 고정 표시
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.textContent = messages[0];
    return;
  }

  let messageIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const type = () => {
    const currentMessage = messages[messageIndex];

    if (!deleting) {
      characterIndex += 1;
      element.textContent = currentMessage.slice(0, characterIndex);

      if (characterIndex >= currentMessage.length) {
        deleting = true;
        window.setTimeout(type, 1500);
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

  type();
};

// 스크롤 애니메이션 (Intersection Observer)
const startRevealAnimation = () => {
  const revealElements = $$('.fade-in');

  if (!('IntersectionObserver' in window)) {
    // 미지원 브라우저용 대체 처리
    revealElements.forEach((element) => element.classList.add('show'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: CONFIG.revealThreshold }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
};

/* ---------------------------------------------------------
   11. 초기화: 현재 STATE로 화면을 한 번 그리고 시작
--------------------------------------------------------- */
new Set(Object.values(RENDERERS)).forEach((render) => render());
syncScrollState();

startTypingEffect(typingElement, CONFIG.typingTexts, CONFIG.typingSpeed);
startRevealAnimation();
loadProjects();

document.documentElement.classList.add('js-enabled');
