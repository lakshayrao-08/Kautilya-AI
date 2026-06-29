const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const dropZone = document.getElementById('dropZone');
const uploadStatus = document.getElementById('uploadStatus');
const mainCta = document.getElementById('mainCta');
const navCta = document.getElementById('navCta');
const liveBadge = document.getElementById('liveBadge');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
});

mainCta.addEventListener('click', () => {
    uploadStatus.textContent = "Scanning active pipelines... Ready for data injection.";
    uploadStatus.style.borderColor = "#f59e0b";
    uploadStatus.style.color = "#f59e0b";
});

navCta.addEventListener('click', (e) => {
    e.preventDefault();
    dropZone.scrollIntoView({ behavior: 'smooth' });
});

['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    }, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
    }, false);
});

dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;

    if (files.length > 0) {
        uploadStatus.textContent = `Analyzing "${files[0].name}" via Kautilya Engine...`;
        uploadStatus.style.color = "#10b981";
        uploadStatus.style.borderColor = "#10b981";
        
        setInterval(() => {
            liveBadge.textContent = "System Pulse: Active";
        }, 1000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const bars = document.querySelectorAll('.mock-bar');
    const statDigit = document.querySelector('.big-stat-digit');

    if (bars.length > 0) {
        setInterval(() => {
            bars.forEach(bar => {
                const randomHeight = Math.floor(Math.random() * 65) + 30;
                bar.style.height = randomHeight + '%';
                bar.style.transition = 'height 0.4s ease-in-out';
            });
        }, 2000);
    }

    if (statDigit) {
        setInterval(() => {
            const baseScore = 99.42;
            const variance = (Math.random() * 0.06).toFixed(2);
            const finalScore = (parseFloat(baseScore) + parseFloat(variance)).toFixed(2);
            statDigit.innerHTML = `${finalScore}<span class="stat-unit">%</span>`;
        }, 3500);
    }
});


setInterval(() => {
    const globalState = localStorage.getItem('kautilya_global_state');
    const pulseIndicator = document.querySelector('.pulse-indicator');
    
    if (globalState && pulseIndicator) {
        const state = JSON.parse(globalState);
        if (state.hasAlert) {
            pulseIndicator.innerHTML = `⚠️ CRITICAL: ${state.count} Boundary Violations in ${state.originModule}`;
            pulseIndicator.style.color = "#ef4444";
            pulseIndicator.style.background = "rgba(239, 68, 68, 0.1)";
            pulseIndicator.style.borderColor = "rgba(239, 68, 68, 0.2)";
        }
    }
}, 1000);