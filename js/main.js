/* =========================================================
   Portfolio JavaScript
   Pure JavaScript (ES6+) / Vanilla JS
   HTML: index.html의 id 및 class와 연결
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. 공통 요소 및 설정
--------------------------------------------------------- */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const CONFIG = {
  githubUsername: 'sosohappy79',
  headerScrollY: 60,
  scrollTopY: 300,
  typingSpeed: 90,
  typingTexts: [
    '새로운 것을 배우고 만드는 일을 좋아합니다.',
    'HTML, CSS, JavaScript를 공부하고 있습니다.',
    '꾸준히 성장하는 웹 개발자가 되겠습니다.'
  ]
};

/* ---------------------------------------------------------
   2. Header scroll effect & scroll-top button
--------------------------------------------------------- */
const header = $('#header');
const scrollTopButton = $('#scroll-top');

const updateScrollUI = () => {
  const scrollY = window.scrollY;

  if (header) {
    header.classList.toggle('scrolled', scrollY >= CONFIG.headerScrollY);
  }

  if (scrollTopButton) {
    scrollTopButton.hidden = scrollY < CONFIG.scrollTopY;
  }
};

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------------------------------------------------------
   3. Mobile navigation
--------------------------------------------------------- */
const hamburger = $('#hamburger');
const navMenu = $('#nav-menu');
const navLinks = $$('.nav__link');

const closeNavigation = () => {
  if (!hamburger || !navMenu) return;

  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger?.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');

  navMenu?.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.addEventListener('click', (event) => {
  if (
    navMenu?.classList.contains('active') &&
    !navMenu.contains(event.target) &&
    !hamburger?.contains(event.target)
  ) {
    closeNavigation();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768) closeNavigation();
});

/* ---------------------------------------------------------
   4. Dark mode / theme state
   - 저장된 테마 우선
   - 저장값이 없으면 OS 테마 감지
--------------------------------------------------------- */
const themeToggle = $('#theme-toggle');
const THEME_STORAGE_KEY = 'soyoung-portfolio-theme';
const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

const getInitialTheme = () => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
  } catch (error) {
    console.warn('테마 설정을 불러오지 못했습니다.', error);
  }

  return systemDarkMode.matches ? 'dark' : 'light';
};

let currentTheme = getInitialTheme();

const renderTheme = (theme) => {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    const icon = $('i', themeToggle);
    const isDark = theme === 'dark';

    if (icon) {
      icon.classList.toggle('fa-moon', !isDark);
      icon.classList.toggle('fa-sun', isDark);
    }

    themeToggle.setAttribute(
      'aria-label',
      isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
    );
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn('테마 설정을 저장하지 못했습니다.', error);
  }
};

renderTheme(currentTheme);

themeToggle?.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  renderTheme(nextTheme);
  saveTheme(nextTheme);
});

// 사용자가 직접 테마를 저장하지 않은 경우에만 OS 테마 변경을 반영
systemDarkMode.addEventListener?.('change', (event) => {
  let hasSavedTheme = false;

  try {
    hasSavedTheme = localStorage.getItem(THEME_STORAGE_KEY) !== null;
  } catch (error) {
    console.warn('저장된 테마를 확인하지 못했습니다.', error);
  }

  if (!hasSavedTheme) {
    renderTheme(event.matches ? 'dark' : 'light');
  }
});

/* ---------------------------------------------------------
   5. Hero typing effect
--------------------------------------------------------- */
const typingElement = $('#typing-text');

const startTypingEffect = (element, messages, speed = 90) => {
  if (!element || messages.length === 0) return;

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

startTypingEffect(typingElement, CONFIG.typingTexts, CONFIG.typingSpeed);

/* ---------------------------------------------------------
   6. Scroll reveal animation
--------------------------------------------------------- */
const revealElements = $$('.fade-in');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  // IntersectionObserver 미지원 브라우저용 대체 처리
  revealElements.forEach((element) => element.classList.add('show'));
}

/* ---------------------------------------------------------
   7. GitHub API projects
   - loading / success / error / empty 상태 관리
   - map()으로 카드 렌더링
   - filter()로 언어별 필터링
--------------------------------------------------------- */
const projectsGrid = $('#projects-grid');
const projectsLoading = $('#projects-loading');
const projectsError = $('#projects-error');
const projectsErrorMessage = $('#projects-error-message');
const projectsEmpty = $('#projects-empty');
const projectFilter = $('#project-filter');
const retryButton = $('#retry-btn');

let repositories = [];
let selectedLanguage = 'All';
let projectRequestController = null;

const setProjectState = (state) => {
  if (projectsLoading) projectsLoading.hidden = state !== 'loading';
  if (projectsError) projectsError.hidden = state !== 'error';
  if (projectsEmpty) projectsEmpty.hidden = state !== 'empty';
  if (projectsGrid) projectsGrid.hidden = state !== 'success';
};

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
      >GitHub 보기 ↗</a>
    </article>
  `;
};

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

const renderProjects = () => {
  if (!projectsGrid) return;

  const filteredRepositories = selectedLanguage === 'All'
    ? repositories
    : repositories.filter((repository) => repository.language === selectedLanguage);

  if (filteredRepositories.length === 0) {
    projectsGrid.innerHTML = '';
    setProjectState('empty');
    return;
  }

  projectsGrid.innerHTML = filteredRepositories
    .map((repository) => createProjectCard(repository))
    .join('');

  setProjectState('success');
};

const renderProjectFilters = () => {
  if (!projectFilter) return;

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
      class="filter__btn ${language === selectedLanguage ? 'active' : ''}"
      data-language="${escapeAttribute(language)}"
      aria-pressed="${language === selectedLanguage}"
    >${escapeHTML(language)}</button>
  `).join('');
};

const loadProjects = async () => {
  if (!projectsGrid) return;

  // 이전 요청이 진행 중이면 취소
  projectRequestController?.abort();
  projectRequestController = new AbortController();

  setProjectState('loading');
  if (projectsErrorMessage) {
    projectsErrorMessage.textContent = '프로젝트를 불러올 수 없습니다.';
  }

  try {
    const apiURL = `https://api.github.com/users/${encodeURIComponent(CONFIG.githubUsername)}/repos?sort=updated&direction=desc&per_page=100`;

    const response = await fetch(apiURL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: projectRequestController.signal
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

    repositories = data.filter((repository) => !repository.fork);
    selectedLanguage = 'All';

    renderProjectFilters();
    renderProjects();
  } catch (error) {
    if (error.name === 'AbortError') return;

    console.error('GitHub 프로젝트 로딩 오류:', error);

    if (projectsErrorMessage) {
      projectsErrorMessage.textContent =
        `프로젝트를 불러올 수 없습니다. ${error.message || '네트워크를 확인해주세요.'}`;
    }

    setProjectState('error');
  }
};

projectFilter?.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-language]');

  if (!filterButton) return;

  selectedLanguage = filterButton.dataset.language;

  $$('.filter__btn', projectFilter).forEach((button) => {
    const isSelected = button.dataset.language === selectedLanguage;

    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  renderProjects();
});

retryButton?.addEventListener('click', loadProjects);

loadProjects();

/* ---------------------------------------------------------
   8. Contact form validation & submission
   - 필수값 및 이메일 형식 검사
   - Formspree 주소 설정 시 실제 전송 시도
--------------------------------------------------------- */
const contactForm = $('#contact-form');
const nameInput = $('#name');
const emailInput = $('#email');
const messageInput = $('#message');
const submitButton = $('#submit-btn');
const formFeedback = $('#form-feedback');

const formFields = [
  {
    input: nameInput,
    error: $('#name-error'),
    validate: (value) => value.trim().length > 0,
    message: '이름을 입력해주세요.'
  },
  {
    input: emailInput,
    error: $('#email-error'),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
    message: '올바른 이메일 주소를 입력해주세요.'
  },
  {
    input: messageInput,
    error: $('#message-error'),
    validate: (value) => value.trim().length > 0,
    message: '메시지를 입력해주세요.'
  }
];

const validateField = (field) => {
  if (!field.input) return true;

  const isValid = field.validate(field.input.value);

  field.input.setAttribute('aria-invalid', String(!isValid));

  if (field.error) {
    field.error.textContent = isValid ? '' : field.message;
  }

  return isValid;
};

formFields.forEach((field) => {
  field.input?.addEventListener('input', () => {
    validateField(field);

    if (formFeedback) formFeedback.textContent = '';
  });

  field.input?.addEventListener('blur', () => validateField(field));
});

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (formFeedback) {
    formFeedback.textContent = '';
    formFeedback.classList.remove('is-error');
  }

  const validationResults = formFields.map(validateField);
  const isFormValid = validationResults.every(Boolean);

  if (!isFormValid) {
    const firstInvalidField = formFields.find(
      (field) => field.input?.getAttribute('aria-invalid') === 'true'
    );

    firstInvalidField?.input?.focus();

    if (formFeedback) {
      formFeedback.textContent = '입력 내용을 확인해주세요.';
      formFeedback.classList.add('is-error');
    }

    return;
  }

  const formAction = contactForm.getAttribute('action') || '';
  const isFormspreeConfigured =
    /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(formAction) &&
    !formAction.includes('YOUR_FORM_ID');

  if (!isFormspreeConfigured) {
    if (formFeedback) {
      formFeedback.textContent =
        '입력이 완료되었습니다. 실제 이메일 전송을 위해 Formspree 주소를 설정해주세요.';
      formFeedback.classList.remove('is-error');
    }
    return;
  }

  const originalButtonText = submitButton?.textContent || 'Send';

  try {
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = '전송 중...';
    }

    const response = await fetch(formAction, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error('메시지 전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
    }

    contactForm.reset();

    formFields.forEach((field) => {
      field.input?.setAttribute('aria-invalid', 'false');
      if (field.error) field.error.textContent = '';
    });

    if (formFeedback) {
      formFeedback.textContent = '메시지가 성공적으로 전송되었습니다. 감사합니다!';
      formFeedback.classList.remove('is-error');
    }
  } catch (error) {
    console.error('문의 폼 전송 오류:', error);

    if (formFeedback) {
      formFeedback.textContent =
        error.message || '전송 중 오류가 발생했습니다. 다시 시도해주세요.';
      formFeedback.classList.add('is-error');
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  }
});

/* ---------------------------------------------------------
   9. Initial accessibility / UI state
--------------------------------------------------------- */
document.documentElement.classList.add('js-enabled');
