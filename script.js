// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 60; // Account for promo banner
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect on hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-bg');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to cards
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.blur-card, .stat-card, .motivation-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add glow effect on hover for interactive elements
document.querySelectorAll('.blur-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.boxShadow = '0 0 60px rgba(139, 92, 246, 0.4)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.boxShadow = '';
    });
});

// Dynamic text animation for hero title
const glitchText = document.querySelector('.glitch-text');
if (glitchText) {
    setInterval(() => {
        glitchText.style.textShadow = `
            ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 rgba(139, 92, 246, 0.5),
            ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 rgba(236, 72, 153, 0.5)
        `;
    }, 100);
}

// Add cursor glow effect
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    cursorGlow.style.cssText = `
        position: fixed;
        width: 200px;
        height: 200px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 100}px;
        top: ${e.clientY - 100}px;
        transition: opacity 0.3s ease;
    `;

    // Remove old glow elements
    const oldGlows = document.querySelectorAll('.cursor-glow');
    if (oldGlows.length > 5) {
        oldGlows[0].remove();
    }

    document.body.appendChild(cursorGlow);

    setTimeout(() => {
        cursorGlow.style.opacity = '0';
        setTimeout(() => cursorGlow.remove(), 300);
    }, 200);
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('K') ? 'K+' : element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('K') ? 'K+' : element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const numberElement = entry.target.querySelector('.stat-number');
            const text = numberElement.textContent;
            let target = parseInt(text.replace(/\D/g, ''));

            animateCounter(numberElement, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// Add pulse effect to CTA buttons
document.querySelectorAll('.btn.glow').forEach(btn => {
    setInterval(() => {
        btn.style.animation = 'pulse-glow 0.5s ease';
        setTimeout(() => {
            btn.style.animation = '';
        }, 500);
    }, 3000);
});

// Add to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 20px var(--glow-purple), 0 0 40px var(--glow-pink); }
        50% { box-shadow: 0 0 40px var(--glow-purple), 0 0 80px var(--glow-pink); }
    }
`;
document.head.appendChild(style);

console.log('🔥 MALVEINES Site Loaded - Let\'s GO! 💪');
