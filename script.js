document.addEventListener('DOMContentLoaded', () => {

    /* ===== BURGER EMOJI BACKGROUND ===== */
    const burgerBg = document.getElementById('burgerBg');
    const burgerEmojis = ['🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔', '🍔'];

    function createBurgerEmoji() {
        const emoji = document.createElement('div');
        emoji.classList.add('burger-emoji');
        emoji.textContent = '🍔';
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        emoji.style.animationDuration = (Math.random() * 15 + 12) + 's';
        emoji.style.animationDelay = (Math.random() * 10) + 's';
        emoji.style.opacity = Math.random() * 0.5 + 0.3;
        burgerBg.appendChild(emoji);

        // Remove old emojis to prevent memory leaks
        setTimeout(() => {
            emoji.remove();
        }, 30000);
    }

    // Create initial batch
    for (let i = 0; i < 50; i++) {
        createBurgerEmoji();
    }

    // Keep creating new ones
    setInterval(() => {
        if (burgerBg.childElementCount < 60) {
            createBurgerEmoji();
        }
    }, 800);


    /* ===== PRELOADER ===== */
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });

    // Fallback — hide preloader after 4s regardless
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 4000);


    /* ===== SCROLL REVEAL ===== */
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => revealObserver.observe(el));


    /* ===== COUNTER ANIMATION ===== */
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = current.toLocaleString('ru-RU');

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }


    /* ===== LIGHTBOX ===== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });


    /* ===== PARALLAX on hero number ===== */
    const heroNumber = document.querySelector('.number-18');

    if (heroNumber && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const rate = scrolled * 0.3;
            heroNumber.style.transform = `translateY(${rate}px) scale(${1 - scrolled * 0.0003})`;
            heroNumber.style.opacity = 1 - scrolled * 0.002;
        }, { passive: true });
    }


    /* ===== CONFETTI BURST on page load ===== */
    setTimeout(() => {
        createConfettiBurst();
    }, 2000);

    function createConfettiBurst() {
        const confettiContainer = document.createElement('div');
        confettiContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9998;overflow:hidden;';
        document.body.appendChild(confettiContainer);

        const colors = ['#f59e0b', '#ef4444', '#fbbf24', '#f97316', '#eab308', '#ffffff'];
        const emojis = ['🍔', '🎂', '🎉', '👑', '🔥', '⭐'];

        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            const isEmoji = Math.random() > 0.6;

            if (isEmoji) {
                confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                confetti.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
            } else {
                confetti.style.width = (Math.random() * 10 + 5) + 'px';
                confetti.style.height = (Math.random() * 10 + 5) + 'px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            }

            confetti.style.position = 'absolute';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transition = 'none';
            confettiContainer.appendChild(confetti);

            const destX = (Math.random() - 0.5) * 400;
            const destY = Math.random() * window.innerHeight + 200;
            const rotation = Math.random() * 720 - 360;
            const duration = Math.random() * 2000 + 2000;
            const delay = Math.random() * 500;

            setTimeout(() => {
                confetti.style.transition = `all ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
                confetti.style.transform = `translate(${destX}px, ${destY}px) rotate(${rotation}deg)`;
                confetti.style.opacity = '0';
            }, delay);
        }

        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }


    /* ===== SMOOTH SECTION TRANSITIONS ===== */
    const sections = document.querySelectorAll('section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.05
    });

    sections.forEach(section => {
        section.style.opacity = '1';
        sectionObserver.observe(section);
    });

});
