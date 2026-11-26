/* ===== Портфолио веб-разработчика — скрипты ===== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollAnimation();
    initSkillBars();
    initContactForm();
    initHeaderScroll();
    initActiveNavLink();
});

/* ===== Мобильное меню ===== */
function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('active');
        toggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ===== Анимация при скролле (Reveal) ===== */
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

/* ===== Анимация полос навыков ===== */
function initSkillBars() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.getAttribute('data-width');
                progress.style.width = width + '%';
                observer.unobserve(progress);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-progress').forEach(progress => {
        observer.observe(progress);
    });
}

/* ===== Форма контактов ===== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;

        // Состояние отправки
        btn.textContent = 'Отправка...';
        btn.disabled = true;

        // Собираем данные формы
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Имитация отправки
        setTimeout(() => {
            alert('Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.');
            form.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });

    // Анимация label при фокусе
    form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('focus', () => {
            field.parentElement.querySelector('label').style.color = '#b91c1c';
        });
        field.addEventListener('blur', () => {
            field.parentElement.querySelector('label').style.color = '';
        });
    });
}

/* ===== Изменение навигации при скролле ===== */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 50) {
            header.style.padding = '10px 0';
            header.style.background = 'rgba(10, 10, 12, 0.95)';
        } else {
            header.style.padding = '0';
            header.style.background = 'rgba(10, 10, 12, 0.8)';
        }

        lastScrollY = currentScrollY;
    });
}

/* ===== Активная ссылка навигации ===== */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (sections.length === 0 || navLinks.length === 0) return;

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -60% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}