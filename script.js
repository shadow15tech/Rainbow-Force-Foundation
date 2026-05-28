// --- NAVBAR MOBILE MENU ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// --- HERO SLIDER ---
const slidesContainer = document.querySelector('.slides-container');
const dots = document.querySelectorAll('.dot');
const leftArrow = document.querySelector('.left-arrow');
const rightArrow = document.querySelector('.right-arrow');
let currentIndex = 0;
const totalSlides = document.querySelectorAll('.slide').length;
let autoSlideInterval;

function updateSlider() {
    slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[currentIndex]) dots[currentIndex].classList.add('active');
}

function nextSlide() { currentIndex = (currentIndex + 1) % totalSlides; updateSlider(); }
function prevSlide() { currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; updateSlider(); }

window.goToSlide = function(index) { currentIndex = index; updateSlider(); resetAutoSlide(); }

if(rightArrow && leftArrow) {
    rightArrow.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    leftArrow.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
}

// Mobile Swipe for Slider
let startX = 0; let endX = 0;
if(slidesContainer) {
    slidesContainer.addEventListener('touchstart', e => startX = e.touches[0].clientX);
    slidesContainer.addEventListener('touchmove', e => endX = e.touches[0].clientX);
    slidesContainer.addEventListener('touchend', () => {
        const diffX = startX - endX;
        if (diffX > 50) { nextSlide(); resetAutoSlide(); } 
        else if (diffX < -50) { prevSlide(); resetAutoSlide(); }
    });
}

function startAutoSlide() { autoSlideInterval = setInterval(nextSlide, 5000); }
function resetAutoSlide() { clearInterval(autoSlideInterval); startAutoSlide(); }
startAutoSlide();

// --- SCROLL ANIMATIONS ---
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            scrollObserver.unobserve(entry.target); 
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.section-fade-up, .section-fade-left, .section-fade-right').forEach(el => scrollObserver.observe(el));

// --- OUR WORK FILTERS ---
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filterValue = button.getAttribute('data-filter');
        workCards.forEach(card => {
            if (filterValue === 'all' || filterValue === card.getAttribute('data-category')) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// --- GALLERY LIGHTBOX ---
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightbox-content');
const closeLightboxBtn = document.getElementById('close-lightbox');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const bgStyle = window.getComputedStyle(item.querySelector('.gallery-img')).backgroundImage;
        lightboxContent.style.backgroundImage = bgStyle;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

closeLightboxBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

// --- CONTACT FORM ---
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('form-success');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        
        setTimeout(() => {
            submitBtn.style.display = 'none';
            successMessage.style.display = 'block';
            contactForm.reset();
            setTimeout(() => {
                successMessage.style.display = 'none';
                submitBtn.style.display = 'block';
                submitBtn.innerText = originalText;
            }, 5000);
        }, 1500);
    });
}

// --- SCROLL TO TOP BUTTON ---
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});