const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-item');

function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

hamburger.addEventListener('click', toggleMenu);

navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev-arrow');
const nextBtn = document.querySelector('.next-arrow');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
const totalSlides = slides.length;
let autoPlayInterval;

function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; 
    updateSlider();
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
        resetAutoPlay();
    });
});

// --- Mobile Swipe Logic ---
let startX = 0;
let endX = 0;
const heroSlider = document.querySelector('.hero-slider');

if (heroSlider) {
    heroSlider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX; 
    });

    heroSlider.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX; 
        
        const swipeThreshold = 50; 
        const diff = startX - endX;

        if (diff > swipeThreshold) {
            nextSlide();
            resetAutoPlay();
        } else if (diff < -swipeThreshold) {
            prevSlide();
            resetAutoPlay();
        }
    });
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

startAutoPlay();

// =========================================
// --- SCROLL FADE-IN ANIMATIONS ---
// =========================================
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // If the element is visible on the screen
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once it has animated in to save performance
            scrollObserver.unobserve(entry.target); 
        }
    });
}, {
    // Trigger when 15% of the element is visible
    threshold: 0.15 
});

// Select all elements that have the fade classes
const animatedElements = document.querySelectorAll('.section-fade-up, .section-fade-left, .section-fade-right');

// Attach the observer to each element
animatedElements.forEach((el) => scrollObserver.observe(el));

// =========================================
// --- GALLERY LIGHTBOX LOGIC ---
// =========================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightboxBtn = document.getElementById('closeLightbox');

// Open Lightbox
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // Find the image inside the clicked item
        const img = item.querySelector('.gallery-img');
        
        // Set the lightbox image source to match the clicked image
        lightboxImg.src = img.src;
        
        // Show the lightbox
        lightbox.classList.add('active');
        
        // Prevent background scrolling while lightbox is open
        document.body.style.overflow = 'hidden'; 
    });
});

// Close Lightbox Function
function closeLightbox() {
    lightbox.classList.remove('active');
    
    // Clear the src after transition ends to avoid flickering next time
    setTimeout(() => {
        lightboxImg.src = '';
    }, 300);
    
    // Restore background scrolling
    document.body.style.overflow = 'auto'; 
}

// Close when clicking the 'X' button
closeLightboxBtn.addEventListener('click', closeLightbox);

// Close when clicking anywhere in the black background outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close when pressing the 'Escape' key on PC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// =========================================
// --- CONTACT FORM LOGIC ---
// =========================================
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('form-success');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Prevent page from reloading
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerText;
        
        // Visual feedback for the user
        submitBtn.innerText = 'Sending Message...';
        submitBtn.style.opacity = '0.8';
        submitBtn.style.cursor = 'wait';
        
        // Simulate network request (1.5 seconds)
        setTimeout(() => {
            // Hide button and show success message
            submitBtn.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Clear all form fields
            contactForm.reset();
            
            // Optional: Reset the form button after 5 seconds so they can send another message
            setTimeout(() => {
                successMessage.style.display = 'none';
                submitBtn.style.display = 'block';
                submitBtn.innerText = originalText;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            }, 5000);
            
        }, 1500);
    });
}