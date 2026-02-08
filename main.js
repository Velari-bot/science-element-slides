import './style.css';

// Spark Particle System (Pyrophoric Theme)
const sparks = [];
const sparkContainer = document.createElement('div');
sparkContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9998;';
document.body.appendChild(sparkContainer);

class Spark {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 5;
        this.speedY = (Math.random() - 0.5) * 5;
        this.color = color || 'var(--element-gold)';
        this.opacity = 1;
        this.element = document.createElement('div');
        this.element.style.cssText = `position:absolute;width:${this.size}px;height:${this.size}px;background:${this.color};border-radius:50%;box-shadow:0 0 10px ${this.color};`;
        sparkContainer.appendChild(this.element);
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.02;
        this.element.style.transform = `translate(${this.x}px, ${this.y}px)`;
        this.element.style.opacity = this.opacity;
    }
}

function animateSparks() {
    for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].update();
        if (sparks[i].opacity <= 0) {
            sparkContainer.removeChild(sparks[i].element);
            sparks.splice(i, 1);
        }
    }
    requestAnimationFrame(animateSparks);
}
animateSparks();

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.9) {
        sparks.push(new Spark(e.clientX, e.clientY));
    }

    // Parallax & Tilt
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    document.querySelectorAll('.bg-blob').forEach((blob, i) => {
        const factor = (i + 1) * 30;
        blob.style.transform = `translate(${(x - 0.5) * factor}px, ${(y - 0.5) * factor}px)`;
    });

    const activeCard = document.querySelector('.slide.active .glass-card');
    if (activeCard) {
        const rotateX = (y - 0.5) * 15;
        const rotateY = (x - 0.5) * -15;
        activeCard.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(50px)`;
    }
});

document.addEventListener('mousedown', (e) => {
    for (let i = 0; i < 15; i++) {
        sparks.push(new Spark(e.clientX, e.clientY, '#fff'));
    }
});

// Slide Navigation Logic Enhanced
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

const updateSlides = () => {
    slides.forEach((slide, index) => {
        slide.classList.remove('active', 'prev', 'next');
        if (index === currentSlide) {
            slide.classList.add('active');
        } else if (index < currentSlide) {
            slide.classList.add('prev');
        } else {
            slide.classList.add('next');
        }
    });

    document.getElementById('current-slide').textContent = currentSlide + 1;
    document.getElementById('total-slides').textContent = totalSlides;

    const progress = ((currentSlide + 1) / totalSlides) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
};

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlides();
    }
});

document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlides();
    }
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlides();
        }
    } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlides();
        }
        // No change needed here, the original code already handles this.
    }
});

// Bohr Model Refined
const createBohrModel = () => {
    const container = document.getElementById('bohr-model');
    if (!container) return;
    container.innerHTML = '';

    const nucleus = document.createElement('div');
    nucleus.className = 'nucleus';
    nucleus.innerHTML = '<span>58P</span><br><span>82N</span>';
    container.appendChild(nucleus);

    const shells = [
        { count: 2, radius: 60, speed: 6 },
        { count: 8, radius: 100, speed: 10 },
        { count: 18, radius: 140, speed: 14 },
        { count: 19, radius: 180, speed: 18 },
        { count: 9, radius: 220, speed: 22 },
        { count: 2, radius: 260, speed: 26 }
    ];

    shells.forEach((shellInfo, shellIdx) => {
        const shell = document.createElement('div');
        shell.className = `electron-shell shell-${shellIdx + 1}`;
        shell.style.width = `${shellInfo.radius * 2}px`;
        shell.style.height = `${shellInfo.radius * 2}px`;
        container.appendChild(shell);

        const delayStep = shellInfo.speed / shellInfo.count;
        for (let i = 0; i < shellInfo.count; i++) {
            const electron = document.createElement('div');
            electron.className = 'electron';
            electron.style.setProperty('--orbit-radius', `${shellInfo.radius}px`);
            electron.style.animationDuration = `${shellInfo.speed}s`;
            electron.style.animationDelay = `${-i * delayStep}s`;
            container.appendChild(electron);
        }
    });
};

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    updateSlides();
    createBohrModel();

    // Fill in student info with a slight delay for effect
    setTimeout(() => {
        document.getElementById('student-name-display').textContent = "Aiden Bender";
        document.getElementById('class-period-display').textContent = "Chemistry - Period 3";
    }, 500);
});
