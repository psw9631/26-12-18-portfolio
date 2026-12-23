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