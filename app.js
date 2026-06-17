const canvas = document.getElementById("scroll-canvas");
const ctx = canvas.getContext("2d");

const frameCount = 240;
const images = [];
let loadedCount = 0;

// Elements
const loader = document.getElementById("loader");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const appContainer = document.getElementById("app");
const scrollIndicator = document.querySelector(".scroll-indicator");

// Generate filenames
const currentFrame = index => `ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

// Preload Images
function preloadImages() {
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            loadedCount++;
            const percent = Math.round((loadedCount / frameCount) * 100);
            progressBar.style.width = `${percent}%`;
            progressText.innerText = `${percent}%`;

            if (loadedCount === frameCount) {
                setTimeout(onAllImagesLoaded, 500); // Small delay for visual satisfaction
            }
        };
        img.onerror = () => {
            // Handle error (e.g. skip and still allow loading to complete)
            console.error(`Error loading frame: ${img.src}`);
            loadedCount++;
            if (loadedCount === frameCount) {
                setTimeout(onAllImagesLoaded, 500);
            }
        };
        images.push(img);
    }
}

function onAllImagesLoaded() {
    // Hide loader
    loader.classList.add("fade-out");
    appContainer.classList.remove("hidden");
    
    // Set up canvas size
    resizeCanvas();
    
    // Draw initial frame
    drawFrame(0);
    
    // Initialize scrolling listeners
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    
    // Initialize Intersection Observer for sections
    initIntersectionObserver();
}

// Draw image with "cover" behavior (equivalent to CSS background-size: cover)
function drawImageCover(ctx, img) {
    const canvasWidth = ctx.canvas.width;
    const canvasHeight = ctx.canvas.height;
    
    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    
    const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    
    const x = (canvasWidth - newWidth) / 2;
    const y = (canvasHeight - newHeight) / 2;
    
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight, x, y, newWidth, newHeight);
}

function drawFrame(index) {
    if (images[index]) {
        drawImageCover(ctx, images[index]);
    }
}

// Handle scroll logic
let ticking = false;
let lastFrameIndex = -1;

function handleScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollTop = window.scrollY;
            const scrollSections = document.querySelectorAll(".scroll-section");
            const animationScrollRange = Math.max(window.innerHeight, (scrollSections.length - 0.2) * window.innerHeight);
            
            // Calculate progress percentage over the scroll-section animation range
            const scrollFraction = Math.min(1.0, Math.max(0.0, scrollTop / animationScrollRange));
            
            // Map scroll percentage to frame index
            const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(scrollFraction * frameCount)));
            
            if (frameIndex !== lastFrameIndex) {
                drawFrame(frameIndex);
                lastFrameIndex = frameIndex;
            }
            
            // Hide mouse scroll indicator after scrolling a bit
            if (scrollTop > 100) {
                scrollIndicator.classList.add("hide");
            } else {
                scrollIndicator.classList.remove("hide");
            }
            
            ticking = false;
        });
        ticking = true;
    }
}

// Handle resizing
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (lastFrameIndex !== -1) {
        drawFrame(lastFrameIndex);
    } else {
        drawFrame(0);
    }
}

let resizeTimeout;
function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        resizeCanvas();
    }, 100);
}

// Intersection Observer for animations
function initIntersectionObserver() {
    const sections = document.querySelectorAll(".scroll-section");
    
    const options = {
        root: null, // viewport
        rootMargin: "0px",
        threshold: 0.2 // trigger when 20% of section is visible
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                // Remove class when scrolled away to allow re-triggering (optional, looks premium)
                entry.target.classList.remove("active");
            }
        });
    }, options);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Start
preloadImages();
