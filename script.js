tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0B2341',
                    light: '#0f2d56',
                    dark: '#071829',
                },
                ember: {
                    DEFAULT: '#F97316',
                    light: '#FB923C',
                    dark: '#EA6C0A',
                },
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            },
            letterSpacing: {
                widest2: '0.2em',
            }
        }
    }
}

// ── Navbar scroll behavior ──
const navbar = document.getElementById('navbar');
const navLogo = document.getElementById('nav-logo');

function updateNav() {
    const scrolled = window.scrollY > 300;
    if (scrolled) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('hero-zone');
        navLogo.src = 'images/logo.png';
        navLogo.style.filter = 'none';
        document.querySelectorAll('.nav-link').forEach(el => {
            el.style.color = '#374151';
        });
    } else {
        navbar.classList.remove('scrolled');
        navbar.classList.add('hero-zone');
        navLogo.src = 'images/logo.png';
        navLogo.style.filter = 'none';
        document.querySelectorAll('.nav-link').forEach(el => {
            el.style.color = '';
        });
    }
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ── Mobile menu ──
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    if (isOpen) {
        mobileMenu.classList.remove('open');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
    } else {
        mobileMenu.classList.add('open');
        iconOpen.classList.add('hidden');
        iconClose.classList.remove('hidden');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
    });
});

// ── Scroll reveal ──
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// ── Form submission ──
function handleFormSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('quote-form');
    const success = document.getElementById('form-success');

    // Build mailto link as fallback
    const name = form.name.value;
    const phone = form.phone.value;
    const product = form.product.value;
    const quantity = form.quantity.value;
    const message = form.message.value;

    const subject = encodeURIComponent(`Quote Request — ${product} — ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nProduct: ${product}\nQuantity: ${quantity}\nMessage: ${message}`
    );

    // Open mailto
    window.location.href = `mailto:sales.shriganpati@gmail.com?subject=${subject}&body=${body}`;

    // Show success
    form.classList.add('hidden');
    success.classList.remove('hidden');
}

// ── Active nav highlight on scroll ──
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
            current = section.id;
        }
    });
}, { passive: true });