// Image and Video data
const imageFiles = [
    'WhatsApp Image 2025-09-07 at 12.40.30.jpeg',
    'WhatsApp Image 2025-09-07 at 12.40.35.jpeg',
    'WhatsApp Image 2025-09-21 at 18.18.55.jpeg',
    'WhatsApp Image 2025-09-21 at 18.18.56.jpeg',
    'WhatsApp Image 2025-09-28 at 14.03.50.jpeg',
    'WhatsApp Image 2025-10-11 at 12.35.31.jpeg',
    'WhatsApp Image 2025-10-12 at 14.42.26.jpeg',
    'WhatsApp Image 2025-10-12 at 14.42.33.jpeg',
    'WhatsApp Image 2025-10-19 at 18.56.04 (1).jpeg',
    'WhatsApp Image 2025-10-19 at 18.56.04.jpeg',
    'WhatsApp Image 2025-10-26 at 13.50.25.jpeg',
    'WhatsApp Image 2025-10-26 at 13.50.26 (1).jpeg',
    'WhatsApp Image 2025-10-26 at 13.50.26.jpeg',
    'WhatsApp Image 2025-10-26 at 13.50.27.jpeg',
    'WhatsApp Image 2025-10-26 at 13.50.29.jpeg',
    'WhatsApp Image 2026-01-18 at 12.36.36.jpeg',
    'WhatsApp Image 2026-01-25 at 12.52.38.jpeg',
    'WhatsApp Image 2026-01-25 at 12.52.39.jpeg',
    'WhatsApp Image 2026-02-15 at 13.22.25.jpeg',
    'WhatsApp Image 2026-02-15 at 13.23.19.jpeg'
];

const videoFiles = [
    'WhatsApp Video 2026-02-15 at 13.23.20.mp4',
    'WhatsApp Video 2026-02-23 at 07.34.41.mp4'
];

// Birthday Messages
const birthdayMessages = [
    "You are the most wonderful person in my life. Thank you for all the beautiful moments we've shared together. Every day with you is a blessing, and I cherish every single memory. You make me smile, you inspire me, and you mean everything to me. Happy Birthday to the most amazing woman I know. I love you! 💕",
    "Happy Birthday to the love of my life! You make every moment special just by being you. Your smile brightens my darkest days, and your love is the greatest gift I could ever ask for. Here's to another year of creating beautiful memories together. I adore you! ❤️",
    "To the most beautiful soul I know - Happy Birthday! You've filled my life with so much joy, laughter, and love. Thank you for being my rock, my inspiration, and my best friend. I'm so grateful to celebrate another year with you by my side. Forever yours! 💖",
    "You are my greatest blessing. On your special day, I want to remind you how incredibly special you are to me. Your kindness, your strength, and your beautiful heart inspire me every single day. Happy Birthday to the woman of my dreams! 🎂💕",
    "They say diamonds are a girl's best friend, but you are MY greatest treasure. Happy Birthday, my love! Here's to celebrating YOU today - the most amazing, beautiful, and wonderful person I've ever known. Thank you for being mine! 💎✨",
    "Happy Birthday to my soulmate, my partner, my everything! Every day spent with you is a day I'm grateful for. You bring out the best in me and make life worth living. I promise to love and cherish you forever. Happy Birthday, baby! 🌹💕",
    "On your birthday, I want to tell you how deeply I love and appreciate you. You are my sunshine, my peace, my home. Every moment with you is precious to me. Here's to celebrating the incredible woman you are. Happy Birthday, my love! ☀️💖",
    "Happy Birthday to the girl of my dreams! You make life so much more beautiful, so much more meaningful. Thank you for your love, your laughter, and your endless support. You mean the world to me, today and always. I love you so much! 🎉💕",
    "To my beautiful Lolade on your special day - You are my favorite person, my greatest adventure, and my forever love. I'm blessed to call you mine. Here's to celebrating YOU and all the wonderful memories we'll create together. Happy Birthday, love! 🌟💖",
    "Happy Birthday to the most extraordinary woman I know! You've touched my heart in ways I never imagined possible. Your love makes me a better person every day. I can't wait to spend the rest of my life loving and celebrating you. Happy Birthday, my queen! 👑💕"
];

let currentSlide = 0;
let currentMessage = 0;
const allMedia = [...imageFiles, ...videoFiles];

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    initializeSlideshow();
    initializeGallery();
    initializeVideos();
    initializeMessages();
    startCountdown();
    setupModalListeners();
    setHeroImage();
    initializeBackgroundMusic();
    initializeCursorEffect();
});

// Set hero image to last photo
function setHeroImage() {
    const heroImage = document.querySelector('.hero-image');
    heroImage.src = `assets/images/${imageFiles[imageFiles.length - 1]}`;
}

// Initialize Slideshow
function initializeSlideshow() {
    const slidesContainer = document.querySelector('.slides');
    const dotsContainer = document.querySelector('.slide-dots');
    
    allMedia.forEach((file, index) => {
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        
        if (file.endsWith('.mp4')) {
            const video = document.createElement('video');
            video.src = `assets/videos/${file}`;
            video.controls = false;
            video.autoplay = false;
            slide.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = `assets/images/${file}`;
            img.alt = `Memory ${index + 1}`;
            slide.appendChild(img);
        }
        
        slidesContainer.appendChild(slide);
        
        const dot = document.createElement('span');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
    
    updateSlideCounter();
}

// Initialize Gallery
function initializeGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    
    imageFiles.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `assets/images/${file}`;
        img.alt = `Photo ${index + 1}`;
        
        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';
        overlay.innerHTML = '<span class="gallery-overlay-text">🔍</span>';
        
        item.appendChild(img);
        item.appendChild(overlay);
        
        item.onclick = (e) => {
            e.stopPropagation();
            openModal(img.src);
        };
        
        galleryGrid.appendChild(item);
    });
}

// Initialize Videos
function initializeVideos() {
    const videosContainer = document.querySelector('.videos-container');
    
    videoFiles.forEach((file, index) => {
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item';
        
        const video = document.createElement('video');
        video.src = `assets/videos/${file}`;
        video.controls = true;
        video.controlsList = 'nodownload';
        
        videoItem.appendChild(video);
        videosContainer.appendChild(videoItem);
    });
}

// Slideshow Controls
function changeSlide(n) {
    goToSlide(currentSlide + n);
}

function goToSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n >= slides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = n;
    }
    
    // Pause all videos
    slides.forEach(slide => {
        const video = slide.querySelector('video');
        if (video) video.pause();
    });
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    updateSlideCounter();
}

function updateSlideCounter() {
    document.getElementById('current-slide').textContent = currentSlide + 1;
    document.getElementById('total-slides').textContent = allMedia.length;
}

// Scroll to slideshow
function scrollToSlideshow() {
    document.getElementById('slideshow').scrollIntoView({ behavior: 'smooth' });
}

// Countdown Timer
function startCountdown() {
    const countdownText = document.getElementById('countdown-text');
    
    // Today is February 24, 2026 - birthday is February 25, 2026
    const today = new Date();
    const currentYear = today.getFullYear();
    const birthdayDate = new Date(currentYear, 1, 25); // February 25
    
    if (today > birthdayDate) {
        birthdayDate.setFullYear(currentYear + 1);
    }
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = birthdayDate.getTime() - now;
        
        if (distance <= 0) {
            countdownText.textContent = '🎉 Happy Birthday! The day is here! 🎉';
            countdownText.style.animation = 'heartBeat 1.5s ease-in-out infinite';
        } else {
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            countdownText.textContent = `Birthday in: ${hours}h ${minutes}m ${seconds}s ⏳`;
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Modal functionality
function openModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const captionText = document.getElementById('caption');
    
    modal.style.display = 'block';
    modalImg.src = imageSrc;
    captionText.textContent = 'Click anywhere to close';
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

function setupModalListeners() {
    const modal = document.getElementById('imageModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = closeModal;
    
    modal.onclick = (event) => {
        if (event.target === modal) {
            closeModal();
        }
    };
    
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (event.key === 'ArrowRight') {
        changeSlide(1);
    }
});

// Auto-advance slideshow every 8 seconds
let autoplayInterval = setInterval(() => {
    // Only auto-advance if not a video
    const currentSlideElement = document.querySelectorAll('.slide')[currentSlide];
    if (!currentSlideElement.querySelector('video')) {
        changeSlide(1);
    }
}, 8000);

// Clear autoplay when user interacts
document.addEventListener('click', () => {
    clearInterval(autoplayInterval);
});

// Restart autoplay on mouse leave
document.addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(() => {
        const currentSlideElement = document.querySelectorAll('.slide')[currentSlide];
        if (!currentSlideElement.querySelector('video')) {
            changeSlide(1);
        }
    }, 8000);
});

// Background Music
function initializeBackgroundMusic() {
    const audio = document.getElementById('background-music');
    audio.volume = 0.3; // Set volume to 30%
    
    // Play music on first user interaction
    const playMusic = () => {
        audio.play().catch(() => {
            // Browser prevented autoplay, user will see a play option
            console.log('Background music will play on user interaction');
        });
        document.removeEventListener('click', playMusic);
        document.removeEventListener('touchstart', playMusic);
    };
    
    document.addEventListener('click', playMusic);
    document.addEventListener('touchstart', playMusic);
}

// Cursor Particle Effect
function initializeCursorEffect() {
    let mouseX = 0;
    let mouseY = 0;
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        createParticle(mouseX, mouseY);
    });
    
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.innerHTML = '✨';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        document.body.appendChild(particle);
        
        // Animate particle
        let opacity = 1;
        let scale = 1;
        let vx = (Math.random() - 0.5) * 4;
        let vy = (Math.random() - 0.5) * 4 - 2;
        
        const animate = () => {
            x += vx;
            y += vy;
            vy += 0.1; // Gravity
            opacity -= 0.02;
            scale *= 0.98;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
            particle.style.transform = `scale(${scale})`;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// Message Rotation
function initializeMessages() {
    displayMessage(currentMessage);
    document.getElementById('total-messages').textContent = birthdayMessages.length;
}

function changeMessage(n) {
    const newMessage = currentMessage + n;
    if (newMessage >= birthdayMessages.length) {
        currentMessage = 0;
    } else if (newMessage < 0) {
        currentMessage = birthdayMessages.length - 1;
    } else {
        currentMessage = newMessage;
    }
    displayMessage(currentMessage);
}

function displayMessage(index) {
    const container = document.querySelector('.messages-container');
    const messages = document.querySelectorAll('.birthday-message');
    
    // Remove old messages
    messages.forEach(msg => msg.remove());
    
    // Create and add new message
    const messageP = document.createElement('p');
    messageP.className = 'birthday-message active';
    messageP.textContent = birthdayMessages[index];
    container.appendChild(messageP);
    
    // Update counter
    document.getElementById('current-message').textContent = index + 1;
}