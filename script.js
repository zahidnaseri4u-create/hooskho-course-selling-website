// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ==================== STICKY NAV + ACTIVE MENU ====================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    updateActiveNav();
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)';
    }
});

// ==================== MOBILE NAVIGATION ====================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==================== TOAST NOTIFICATION SYSTEM ====================
const toastContainer = document.getElementById('toastContainer');

function showToast(message, type = 'success') {
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span style="margin-left: 8px;">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
    }, 3000);
}

// ==================== HERO STATS ANIMATION ====================
const heroStats = document.querySelectorAll('.stat-number-hero');
let heroAnimated = false;

function animateHeroStats() {
    if (heroAnimated) return;
    
    heroStats.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 60;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.floor(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
    heroAnimated = true;
}

setTimeout(animateHeroStats, 500);

// ==================== MAIN STATS COUNTERS ====================
const statNumbers = document.querySelectorAll('.stats-grid .stat-number');
let mainStatsAnimated = false;

function animateMainCounters() {
    if (mainStatsAnimated) return;
    const triggerBottom = window.innerHeight * 0.8;
    const statsSection = document.querySelector('.impact-stats');
    if (!statsSection) return;
    
    const sectionTop = statsSection.getBoundingClientRect().top;
    
    if (sectionTop < triggerBottom) {
        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.innerText = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
        mainStatsAnimated = true;
    }
}

window.addEventListener('scroll', animateMainCounters);
animateMainCounters();

// ==================== DARK MODE TOGGLE ====================
const themeToggleCheckbox = document.getElementById('themeToggleCheckbox');

function setTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        if (themeToggleCheckbox) themeToggleCheckbox.checked = true;
    } else {
        document.body.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        if (themeToggleCheckbox) themeToggleCheckbox.checked = false;
    }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setTheme(true);
} else {
    setTheme(false);
}

if (themeToggleCheckbox) {
    themeToggleCheckbox.addEventListener('change', (e) => {
        setTheme(e.target.checked);
    });
}

// ==================== NEWSLETTER WITH TOAST ====================
const footerForm = document.getElementById('footerNewsletter');
if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('footerEmail');
        const email = emailInput.value.trim();
        if (email && email.includes('@') && email.includes('.')) {
            showToast(`✓ Successfully subscribed! Updates sent to ${email}`, 'success');
            emailInput.value = '';
            let subs = JSON.parse(localStorage.getItem('hooshko_subs') || '[]');
            if (!subs.includes(email)) {
                subs.push(email);
                localStorage.setItem('hooshko_subs', JSON.stringify(subs));
            }
        } else {
            showToast('Please enter a valid email address', 'error');
        }
    });
}

// ==================== BACK TO TOP WITH FADE ====================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==================== PARTICLE SYSTEM ====================
function createParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;
    
    const particleCount = 60;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 15 + 8}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        
        container.appendChild(particle);
    }
}

createParticles();

// ==================== MOUSE-FOLLOW PARALLAX EFFECT ====================
const heroVisual = document.getElementById('heroVisual');
const glassCards = document.querySelectorAll('.glass-card');

if (heroVisual) {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        glassCards.forEach(card => {
            const depth = card.getAttribute('data-depth') || 0.15;
            const moveX = (mouseX - 0.5) * 30 * depth;
            const moveY = (mouseY - 0.5) * 30 * depth;
            
            card.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
    
    document.addEventListener('mouseleave', () => {
        glassCards.forEach(card => {
            card.style.transform = 'translate(0px, 0px)';
        });
    });
}

// ==================== VANILLA TILT FOR GLASS CARDS ====================
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.glass-card'), {
        max: 8,
        speed: 400,
        glare: true,
        'max-glare': 0.15,
        scale: 1.02,
        gyroscope: true
    });
}

// ==================== FLOATING CARD ANIMATIONS ====================
glassCards.forEach((card, index) => {
    card.style.animation = `floatCard ${3 + index * 0.5}s ease-in-out infinite`;
});

const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes floatCard {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
    }
`;
document.head.appendChild(styleSheet);