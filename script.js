// --- 1. HIỆU ỨNG CÀNH HOA ĐÀO GÓC PHẢI ĐUNG ĐƯA & CÁNH HOA RƠI CHÉO ---
const canvas = document.getElementById('sakura-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let petals = [];
let windTime = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

let flowerNodes = [];

function drawSakuraFlower(x, y, scale, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    for (let i = 0; i < 5; i++) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.fillStyle = `rgba(255, 192, 213, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-5, -6, -6, -14, 0, -16);
        ctx.bezierCurveTo(6, -14, 5, -6, 0, 0);
        ctx.fill();
    }

    ctx.fillStyle = `rgba(236, 72, 153, ${alpha})`;
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawCherryBranch(swayAngle) {
    flowerNodes = [];
    ctx.save();
    ctx.translate(width + 10, -10);
    ctx.rotate(swayAngle);

    ctx.strokeStyle = '#4a2c35';
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-110, 45, -240, 125);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-85, 35);
    ctx.quadraticCurveTo(-130, 85, -175, 130);
    ctx.stroke();

    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-145, 70);
    ctx.quadraticCurveTo(-200, 65, -265, 85);
    ctx.stroke();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-50, 20);
    ctx.quadraticCurveTo(-75, 70, -105, 105);
    ctx.stroke();

    const relativeFlowers = [
        { x: -65, y: 28, s: 0.95 },
        { x: -95, y: 55, s: 1.1 },
        { x: -105, y: 105, s: 0.85 },
        { x: -135, y: 88, s: 1.05 },
        { x: -175, y: 130, s: 0.9 },
        { x: -165, y: 72, s: 1.15 },
        { x: -205, y: 105, s: 1.0 },
        { x: -240, y: 125, s: 0.95 },
        { x: -225, y: 75, s: 0.85 },
        { x: -265, y: 85, s: 0.9 },
        { x: -125, y: 42, s: 0.8 },
        { x: -195, y: 120, s: 0.8 }
    ];

    relativeFlowers.forEach(f => {
        drawSakuraFlower(f.x, f.y, f.s, 0.95);
        const cos = Math.cos(swayAngle);
        const sin = Math.sin(swayAngle);
        const worldX = (width + 10) + (f.x * cos - f.y * sin);
        const worldY = (-10) + (f.x * sin + f.y * cos);
        flowerNodes.push({ x: worldX, y: worldY });
    });

    ctx.restore();
}

class SakuraPetal {
    constructor(initial = false) {
        this.reset(initial);
    }

    reset(initial = false) {
        if (initial) {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
        } else if (flowerNodes.length > 0 && Math.random() < 0.75) {
            const node = flowerNodes[Math.floor(Math.random() * flowerNodes.length)];
            this.x = node.x + (Math.random() - 0.5) * 20;
            this.y = node.y + (Math.random() - 0.5) * 20;
        } else {
            this.x = width * 0.4 + Math.random() * (width * 0.65);
            this.y = -15;
        }

        this.size = Math.random() * 5 + 5.5;
        this.speedY = Math.random() * 1.1 + 0.7;
        this.speedX = -(Math.random() * 1.8 + 1.0);
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.05;
        this.sway = Math.random() * 0.025 + 0.01;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.45 + 0.45;

        const colors = [
            `rgba(255, 183, 206, ${this.opacity})`,
            `rgba(249, 168, 212, ${this.opacity})`,
            `rgba(244, 114, 182, ${this.opacity})`
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.swayOffset += this.sway;
        this.x += this.speedX + Math.sin(this.swayOffset) * 0.75;
        this.y += this.speedY;
        this.angle += this.spin;

        if (this.y > height + 20 || this.x < -30) {
            this.reset(false);
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
        ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 50; i++) {
    petals.push(new SakuraPetal(true));
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    windTime += 0.02;
    const swayAngle = Math.sin(windTime) * 0.045 + Math.sin(windTime * 2.1) * 0.015;
    drawCherryBranch(swayAngle);
    petals.forEach(petal => {
        petal.update();
        petal.draw();
    });
    requestAnimationFrame(animate);
}
animate();

// --- 2. TRÌNH PHÁT NHẠC ---
const audio = document.getElementById('bg-music');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const discIcon = document.getElementById('disc-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const songNameEl = document.getElementById('song-name');

const playlist = [
    {
        name: "Rồi Ta Sẽ Ngắm Pháo Hoa Cùng Nhau",
        src: "nhạc1.mp3"
    },
    {
        name: "Tôi Chở Em Về",
        src: "nhạc2.mp3"
    }
];

let currentSongIndex = 0;
let isDragging = false;
let isPlaying = false;

progressBar.min = 0;
progressBar.max = 100;
progressBar.step = 0.01;

function loadSong(index) {
    stopMusic();
    audio.currentTime = 0;
    const song = playlist[index];
    songNameEl.innerText = song.name;
    audio.src = encodeURI(song.src);
    progressBar.value = 0;
    progressBar.style.background = `linear-gradient(to right, #f472b6 0%, rgba(255, 255, 255, 0.18) 0%)`;
    currentTimeEl.innerText = "0:00";
}

loadSong(currentSongIndex);

function syncMusicProgress() {
    if (isPlaying && audio.duration > 0 && !isDragging) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = percent;
        progressBar.style.background = `linear-gradient(to right, #f472b6 ${percent}%, rgba(255, 255, 255, 0.18) ${percent}%)`;
        currentTimeEl.innerText = formatTime(audio.currentTime);
        durationTimeEl.innerText = formatTime(audio.duration);
    }
    requestAnimationFrame(syncMusicProgress);
}
requestAnimationFrame(syncMusicProgress);

function playMusic() {
    audio.play().then(() => {
        isPlaying = true;
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-stop');
        if (discIcon) discIcon.classList.add('fa-spin');
        playBtn.classList.add('playing');
    }).catch(err => {
        alert("Không tìm thấy file '" + playlist[currentSongIndex].src + "' trong thư mục ProfileWeb! Hãy kiểm tra lại tên file.");
        stopMusic();
    });
}

function stopMusic() {
    isPlaying = false;
    audio.pause();
    playIcon.classList.remove('fa-stop');
    playIcon.classList.add('fa-play');
    if (discIcon) discIcon.classList.remove('fa-spin');
    playBtn.classList.remove('playing');
}

playBtn.addEventListener('click', () => {
    if (!isPlaying) {
        playMusic();
    } else {
        stopMusic();
    }
});

prevBtn.addEventListener('click', () => {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
    } else {
        currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
        loadSong(currentSongIndex);
        playMusic();
    }
});

nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % playlist.length;
    loadSong(currentSongIndex);
    playMusic();
});

audio.addEventListener('loadedmetadata', () => {
    durationTimeEl.innerText = formatTime(audio.duration);
});

progressBar.addEventListener('mousedown', () => isDragging = true);
progressBar.addEventListener('touchstart', () => isDragging = true);

progressBar.addEventListener('input', () => {
    const val = progressBar.value;
    progressBar.style.background = `linear-gradient(to right, #f472b6 ${val}%, rgba(255, 255, 255, 0.18) ${val}%)`;
    if (audio.duration) {
        currentTimeEl.innerText = formatTime((val / 100) * audio.duration);
    }
});

progressBar.addEventListener('change', () => {
    if (audio.duration) {
        audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
    isDragging = false;
});

audio.addEventListener('ended', () => {
    nextBtn.click();
});

function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// --- 3. COPY TEXT THÔNG BÁO ---
function copyText(text, message) {
    navigator.clipboard.writeText(text);
    const toast = document.getElementById('toast');
    toast.innerText = message + ' (' + text + ')';
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}
