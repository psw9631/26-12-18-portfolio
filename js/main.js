/* ==============================
   1. DOM 요소 선택
============================== */

const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');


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