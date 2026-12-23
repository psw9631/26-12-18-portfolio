/* ==============================
   1. DOM 요소 선택
============================== */

const header = document.querySelector('#header');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');
const scrollTopButton = document.querySelector('#scroll-top');
const themeToggle = document.querySelector('#theme-toggle');

/* ==============================
   2. 햄버거 메뉴
============================== */

/* 메뉴 버튼 상태 업데이트 */

const updateMenuButton = (isOpen) => {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');

    menuToggle.textContent = isOpen ? '✕' : '☰';
};

/* 햄버거 메뉴 토글 */

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');

    updateMenuButton(isOpen);
});


/* ==============================
   3. 메뉴 선택 시 자동 닫기
============================== */

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');

        updateMenuButton(false);
    });
});


/* ==============================
   4. 스크롤 이벤트
============================== */

const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

const updateScrollState = () => {
    const scrollPosition = window.scrollY;

    // 헤더 스타일 변경
    header.classList.toggle(
        'scrolled',
        scrollPosition >= HEADER_SCROLL_THRESHOLD
    );

    // 맨 위로 이동 버튼 표시
    scrollTopButton.classList.toggle(
        'visible',
        scrollPosition >= SCROLL_TOP_THRESHOLD
    );
};

window.addEventListener('scroll', updateScrollState);

updateScrollState();


/* ==============================
   5. 맨 위로 이동 버튼
============================== */

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'auto'
    });
});

/* ==============================
   6. 스크롤 등장 애니메이션
============================== */

const REVEAL_THRESHOLD = 0.2;

/* 애니메이션 대상 선택 */

const revealElements = document.querySelectorAll(
    '.section h2, .about-content, .skill-card, .project-card, #contact-form'
);

/* Intersection Observer 생성 */

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting &&
            entry.intersectionRatio >= REVEAL_THRESHOLD) {

            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal');

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: REVEAL_THRESHOLD
});

/* 애니메이션 대상 관찰 시작 */

const observeRevealElement = (element) => {
    element.classList.add('reveal-pending');
    revealObserver.observe(element);
};

revealElements.forEach(observeRevealElement);

/* ==============================
   7. 다크 모드
============================== */

const THEME_STORAGE_KEY = 'portfolio-theme';

const systemTheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
);

/* 저장된 테마 불러오기 */

const getSavedTheme = () => {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
    } catch (error) {
        console.warn('저장된 테마를 불러올 수 없습니다.', error);
    }

    return null;
};

/* 테마 적용 */

const applyTheme = (theme) => {
    const isDark = theme === 'dark';

    document.documentElement.setAttribute('data-theme', theme);

    themeToggle.textContent = isDark ? '☀' : '☾';

    themeToggle.setAttribute(
        'aria-label',
        isDark ? '라이트 모드 전환' : '다크 모드 전환'
    );
};

/* 초기 테마 설정 */

let selectedTheme = getSavedTheme();

const initialTheme = selectedTheme ??
    (systemTheme.matches ? 'dark' : 'light');

applyTheme(initialTheme);

/* 테마 전환 버튼 */

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme;

    selectedTheme = currentTheme === 'dark' ? 'light' : 'dark';

    applyTheme(selectedTheme);

    try {
        localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
    } catch (error) {
        console.warn('테마 설정을 저장할 수 없습니다.', error);
    }
});

/* 시스템 테마 변경 감지 */

systemTheme.addEventListener('change', (event) => {
    if (selectedTheme === null) {
        applyTheme(event.matches ? 'dark' : 'light');
    }
});

/* ==============================
   8. 문의 폼 요소 선택
============================== */

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

const submitButton = contactForm.querySelector(
    'button[type="submit"]'
);

const formFields = contactForm.querySelectorAll(
    'input, textarea'
);

/* 이메일 형식 정규표현식 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* 필수 입력 오류 메시지 */

const errorMessages = {
    name: '이름을 입력해 주세요.',
    email: '이메일을 입력해 주세요.',
    message: '메시지를 입력해 주세요.'
};

/* ==============================
   9. 입력값 유효성 검사
============================== */

const validateField = (field) => {
    const { id, value } = field;
    const trimmedValue = value.trim();

    const errorElement = document.querySelector(
        `#${id}-error`
    );

    let errorMessage = '';

    // 필수 입력값 검사
    if (trimmedValue === '') {
        errorMessage = errorMessages[id];
    }

    // 이메일 형식 검사
    else if (
        id === 'email' &&
        (!EMAIL_PATTERN.test(trimmedValue) || field.validity.typeMismatch)
    ) {
        errorMessage = '올바른 이메일 형식을 입력해 주세요.';
    }

    // 오류 메시지 출력
    errorElement.textContent = errorMessage;

    // 입력창 유효성 상태 변경
    field.setAttribute(
        'aria-invalid',
        String(errorMessage !== '')
    );

    // 유효성 검사 결과 반환
    return errorMessage === '';
};

/* ==============================
   10. 실시간 입력값 검사
============================== */

formFields.forEach((field) => {
    field.addEventListener('input', () => {
        validateField(field);

        // 기존 제출 결과 메시지 초기화
        formStatus.textContent = '';
        formStatus.classList.remove('success', 'error');
    });
});

/* ==============================
   11. 문의 폼 제출 처리
============================== */

contactForm.addEventListener('submit', async (event) => {
    // 기본 폼 제출 동작 방지
    event.preventDefault();

    if (submitButton.disabled) {
        return;
    }

    let isValid = true;
    let firstInvalidField = null;

    // 전체 입력 필드 검사
    formFields.forEach((field) => {
        if (!validateField(field)) {
            isValid = false;

            if (firstInvalidField === null) {
                firstInvalidField = field;
            }
        }
    });

    // 기존 상태 클래스 초기화
    formStatus.classList.remove('success', 'error');

    // 유효성 검사 실패
    if (!isValid) {
        formStatus.textContent = '입력 내용을 다시 확인해 주세요.';
        formStatus.classList.add('error');

        firstInvalidField.focus();

        return;
    }

    const formData = new FormData(contactForm);

    submitButton.disabled = true;
    formFields.forEach((field) => {
        field.readOnly = true;
    });
    formStatus.textContent = '문의를 보내는 중입니다.';

    try {
        const response = await fetch('https://formspree.io/f/xqpbgbqq', {
            method: 'POST',
            headers: {
                Accept: 'application/json'
            },
            body: formData
        });

        if (!response.ok) {
            throw new Error(`Formspree 요청 실패: ${response.status}`);
        }

        contactForm.reset();
        formFields.forEach((field) => {
            field.removeAttribute('aria-invalid');
        });

        formStatus.textContent = '문의가 전송되었습니다.';
        formStatus.classList.add('success');
    } catch (error) {
        console.error(error);
        formStatus.textContent = '문의를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.';
        formStatus.classList.add('error');
    } finally {
        formFields.forEach((field) => {
            field.readOnly = false;
        });
        submitButton.disabled = false;
    }
});

/* 제출 버튼 활성화 */

submitButton.disabled = false;

/* ==============================
   12. GitHub API 기본 설정
============================== */

const GITHUB_USERNAME = 'psw9631';

const GITHUB_API_URL =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;


/* ==============================
   13. GitHub 저장소 데이터 요청
============================== */

const fetchRepositories = async () => {
    try {
        const response = await fetch(GITHUB_API_URL);

        // HTTP 응답 상태 확인
        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        // JSON 데이터를 JavaScript 객체로 변환
        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error('저장소 목록 형식이 올바르지 않습니다.');
        }

        return repositories;

    } catch (error) {
        console.error('GitHub API 호출 실패:', error.message);

        return null;
    }
};
/* ==============================
   14. 프로젝트 카드 DOM 요소 선택
============================== */

const projectList = document.querySelector('#project-list');
const projectFilters = document.querySelector('#project-filters');
const projectStatus = document.querySelector('#project-status');
const projectTemplate = document.querySelector('#project-template');


/* ==============================
   15. 프로젝트 카드 생성
============================== */

const createProjectCard = (repository) => {
    // 저장소 데이터 구조분해 할당
    const {
        name,
        description,
        language,
        html_url
    } = repository;

    // 프로젝트 카드 템플릿 복제
    const card = projectTemplate.content
        .querySelector('.project-card')
        .cloneNode(true);

    // 프로젝트 이름
    card.querySelector('.project-name').textContent = name;

    // 프로젝트 설명
    card.querySelector('.project-description').textContent =
        description ?? '등록된 설명이 없습니다.';

    // 주요 사용 언어
    card.querySelector('.project-language').textContent =
        language ?? '미지정';

    // GitHub 저장소 링크
    const projectLink = card.querySelector('.project-link');

    projectLink.href = html_url;

    projectLink.setAttribute(
        'aria-label',
        `${name} GitHub 저장소 보기`
    );

    return card;
};


/* ==============================
   16. 프로젝트 카드 렌더링
============================== */

const renderProjects = (repositories) => {
    // 기존 프로젝트 카드 관찰 종료
    projectList.querySelectorAll('.project-card').forEach((card) => {
        revealObserver.unobserve(card);
    });

    // 저장소 배열을 프로젝트 카드 배열로 변환
    const projectCards = repositories.map(createProjectCard);

    // 기존 목록을 새로운 카드로 교체
    projectList.replaceChildren(...projectCards);

    // 스크롤 등장 애니메이션 적용
    projectCards.forEach(observeRevealElement);
};


/* ==============================
   16-1. 프로젝트 필터 상태 관리
============================== */

const STATE = {
    allRepositories: [],
    selectedLanguage: '전체'
};


/* ==============================
   16-2. 프로젝트 언어별 필터링
============================== */

const filterProjects = (language) => {
    // 선택된 언어 상태 변경
    STATE.selectedLanguage = language;

    // 조건에 맞는 프로젝트 추출
    const filteredRepositories = STATE.selectedLanguage === '전체'
        ? STATE.allRepositories
        : STATE.allRepositories.filter((repository) => {
            return (repository.language ?? '미지정') === STATE.selectedLanguage;
        });

    // 필터링된 프로젝트 출력
    renderProjects(filteredRepositories);

    // 선택된 필터 버튼 스타일 변경
    const filterButtons = projectFilters.querySelectorAll('.filter-button');

    filterButtons.forEach((button) => {
        const isActive = button.dataset.language === STATE.selectedLanguage;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
};


/* ==============================
   16-3. 언어 필터 버튼 자동 생성
============================== */

const renderFilters = (repositories) => {
    // 기존 필터 버튼 초기화
    projectFilters.replaceChildren();

    // 저장소에서 주요 언어 추출
    const languages = repositories.map((repository) => {
        return repository.language ?? '미지정';
    });

    // 중복 언어 제거 및 전체 버튼 추가
    const uniqueLanguages = ['전체', ...new Set(languages)];

    // 언어별 필터 버튼 생성
    uniqueLanguages.forEach((language) => {
        const button = document.createElement('button');

        button.type = 'button';
        button.classList.add('filter-button');
        button.textContent = language;
        button.dataset.language = language;

        // 초기 선택 상태 설정
        const isActive = language === STATE.selectedLanguage;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));

        // 필터 버튼 클릭 이벤트 등록
        button.addEventListener('click', () => {
            filterProjects(language);
        });

        // 필터 버튼 화면에 추가
        projectFilters.append(button);
    });
};

/* ==============================
   17. 프로젝트 상태 관리
============================== */

/* 로딩 상태 */

const showLoading = () => {
    projectFilters.replaceChildren();
    projectList.replaceChildren();

    projectStatus.innerHTML = `
        <div class="loading-container">
            <div class="loading-spinner" aria-hidden="true"></div>
            <p>프로젝트를 불러오는 중입니다.</p>
        </div>
    `;
};

/* 빈 데이터 상태 */

const showEmpty = () => {
    projectList.replaceChildren();

    projectStatus.innerHTML = `
        <div class="empty-container">
            <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
            <p>표시할 프로젝트가 없습니다.</p>
        </div>
    `;
};

/* 오류 상태 */

const showError = () => {
    projectList.replaceChildren();

    projectStatus.innerHTML = `
        <div class="error-container">
            <i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
            <p>프로젝트를 불러올 수 없습니다.</p>
            <button type="button" class="retry-button">
                <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
                다시 시도
            </button>
        </div>
    `;

    // 재시도 버튼 선택
    const retryButton = projectStatus.querySelector('.retry-button');

    // 재시도 이벤트 등록
    retryButton.addEventListener('click', loadProjects);
};

/* 상태 메시지 초기화 */

const clearProjectStatus = () => {
    projectStatus.replaceChildren();
};


/* ==============================
   18. 프로젝트 데이터 불러오기
============================== */

const loadProjects = async () => {
    // 로딩 상태 표시
    showLoading();

    // GitHub API 데이터 요청
    const repositories = await fetchRepositories();

    // 데이터 요청 실패
    if (repositories === null) {
        showError();
        return;
    }

    // 빈 데이터 처리
    if (repositories.length === 0) {
        showEmpty();
        return;
    }

    // 로딩 메시지 제거
    clearProjectStatus();

    // 전체 저장소 데이터 저장
    STATE.allRepositories = repositories;

    // 선택된 필터 초기화
    STATE.selectedLanguage = '전체';

    // 언어 필터 버튼 생성
    renderFilters(STATE.allRepositories);

    // 전체 프로젝트 카드 출력
    renderProjects(STATE.allRepositories);
};

// 프로젝트 불러오기 실행
loadProjects();

/* Hero 타자기 효과 */

const heroIntro = document.querySelector('#hero-intro');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const typeHeroIntro = () => {
    if (!heroIntro || reducedMotion.matches) {
        return;
    }

    const introText = heroIntro.textContent.trim();
    const characters = Array.from(introText);
    const typingText = document.createElement('span');
    let characterIndex = 0;

    typingText.setAttribute('aria-hidden', 'true');
    typingText.classList.add('hero-typing');
    heroIntro.setAttribute('aria-label', introText);
    heroIntro.replaceChildren(typingText);

    const typeNextCharacter = () => {
        if (reducedMotion.matches || characterIndex === characters.length) {
            heroIntro.textContent = introText;
            heroIntro.removeAttribute('aria-label');
            return;
        }

        typingText.textContent += characters[characterIndex];
        characterIndex += 1;

        window.setTimeout(typeNextCharacter, 65);
    };

    typeNextCharacter();
};

typeHeroIntro();