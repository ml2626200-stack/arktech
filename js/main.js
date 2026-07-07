/* ============================================
   ArkTech Trade — 公司官网交互脚本
   ============================================ */

// ========== DOM 元素引用 ==========
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');

// ========== 主题切换（默认暗色）==========
(function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  // 无保存记录时保持 HTML 标签上的 data-theme="dark"
  updateThemeIcon();
})();

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon();
});

function updateThemeIcon() {
  const theme = document.documentElement.getAttribute('data-theme');
  const isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  themeToggle.textContent = isDark ? '☀️' : '🌙';
}

// ========== 导航栏滚动阴影 ==========
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  header.classList.toggle('header--scrolled', currentScrollY > 10);
  lastScrollY = currentScrollY;
});

// ========== 汉堡菜单（移动端）==========
hamburger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('header__nav--open');
  hamburger.classList.toggle('hamburger--open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.header__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('header__nav--open');
    hamburger.classList.remove('hamburger--open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ========== Intersection Observer：导航高亮 ==========
const navLinks = document.querySelectorAll('.header__link');
const sections = [...navLinks]
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle(
            'header__link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(section => observer.observe(section));

// ========== 数字滚动动画 ==========
function animateCounters() {
  const counters = document.querySelectorAll('.counter__num');
  const speed = 50; // 数字越小动画越快

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (!target || counter.dataset.animated) return;

    counter.dataset.animated = 'true';
    const increment = target / speed;
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    };

    requestAnimationFrame(updateCounter);
  });
}

// 当统计区域进入视口时触发动画
const counterSection = document.querySelector('.counter');
if (counterSection) {
  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  counterObserver.observe(counterSection);
}

// ========== 滚动渐显动画 ==========
function initRevealAnimations() {
  const revealEls = document.querySelectorAll(
    '.about__card, .service-card, .counter__item, .contact__info, .contact__form'
  );

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i % 3 * 0.1}s`;
    revealObserver.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initRevealAnimations();
});

// ========== 联系表单提交 ==========
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '提交成功 ✓';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
    }, 2500);
    contactForm.reset();
  });
}
