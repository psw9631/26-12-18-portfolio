/* ==============================
   1. DOM 요소 선택
============================== */

const header = document.querySelector('#header');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');
const scrollTopButton = document.querySelector('#scroll-top');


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