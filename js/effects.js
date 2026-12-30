// Visual effects shared by every page
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasMouse = window.matchMedia('(hover: hover)').matches;

// Scroll "XP bar" and shrinking header
const xpBar = document.createElement('div');
xpBar.id = 'xpBar';
document.body.append(xpBar);
const header = document.querySelector('.header');

function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    xpBar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Floating embers that run away from the mouse
if (!reduceMotion) {
    const canvas = document.createElement('canvas');
    canvas.id = 'embers';
    document.body.append(canvas);
    const ctx = canvas.getContext('2d');
    const mouse = { x: -999, y: -999 };
    let embers = [];

    function newEmber(y) {
        return { x: Math.random() * canvas.width, y: y, size: Math.random() * 2.5 + 1,
                 speed: Math.random() * 0.3 + 0.1, color: Math.random() < 0.8 ? '#b98cff' : '#5ef2ff' };
    }
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const count = Math.min(70, Math.floor(canvas.width / 20));
        embers = Array.from({ length: count }, () => newEmber(Math.random() * canvas.height));
    }
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        embers.forEach((e, i) => {
            e.y -= e.speed;
            const dx = e.x - mouse.x, dy = e.y - mouse.y, d = Math.hypot(dx, dy);
            if (d > 0 && d < 100) { e.x += dx / d * 2; e.y += dy / d * 2; }
            if (e.y < -5) embers[i] = newEmber(canvas.height + 5);
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = e.color;
            ctx.fillRect(e.x, e.y, e.size, e.size);   // square "pixels"
        });
        requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    resize();
    draw();
}

// Sections appear as you scroll to them
if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting).forEach(entry => {
            const el = entry.target;
            el.classList.add('visible');
            observer.unobserve(el);
            // remove the classes afterwards so hover effects work normally
            setTimeout(() => el.classList.remove('reveal', 'visible'), 800);
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.myPicture, .abtMeText, .infoCard, .mySkills, .VideoGameDevelopmentSkills, .WebDevelopmentSkills, .TechnicalSkills, .gameCard, .webProject, .overviewText, .overviewFeatures, .gameScreenshots img, .contribution, .card, .gameplay, .contactText, .contactForm')
        .forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}

// Cards tilt towards the mouse
if (!reduceMotion && hasMouse) {
    document.querySelectorAll('.gameCard, .webProject, .infoCard').forEach(card => {
        card.addEventListener('mousemove', e => {
            const box = card.getBoundingClientRect();
            const x = (e.clientX - box.left) / box.width - 0.5;
            const y = (e.clientY - box.top) / box.height - 0.5;
            card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.03)`;
        });
        card.addEventListener('mouseleave', () => card.style.transform = '');
    });
}

// Typing effect on the home page
const role = document.querySelector('.myPosition');
if (role && !reduceMotion) {
    const words = ['Junior Game Developer', 'Gameplay Programmer', 'Level Designer'];
    let word = 0, length = 0, deleting = false;
    role.classList.add('typing');
    (function type() {
        length += deleting ? -1 : 1;
        role.textContent = words[word].slice(0, length);
        let wait = deleting ? 40 : 80;
        if (length === words[word].length) { deleting = true; wait = 1800; }
        else if (length === 0) { deleting = false; word = (word + 1) % words.length; wait = 300; }
        setTimeout(type, wait);
    })();
}

// Silent gameplay videos only play while on screen (they are heavy)
if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.play().catch(() => {});
            else entry.target.pause();
        });
    }, { threshold: 0.25 });
    document.querySelectorAll('video[muted]').forEach(v => videoObserver.observe(v));
}

// Click a screenshot to see it full screen
const shots = document.querySelectorAll('.gameScreenshots img');
if (shots.length) {
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.hidden = true;
    const big = document.createElement('img');
    lightbox.append(big);
    document.body.append(lightbox);
    shots.forEach(img => img.addEventListener('click', () => {
        big.src = img.src; big.alt = img.alt; lightbox.hidden = false;
    }));
    lightbox.addEventListener('click', () => lightbox.hidden = true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.hidden = true; });
}
