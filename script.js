document.addEventListener('DOMContentLoaded', () => {
    
    // --- Responsive Mobile Toggle Menu ---
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- Hero Banner Slider Logic ---
    const sliderWrapper = document.getElementById('sliderWrapper');
    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    
    let currentIdx = 0;
    const totalSlides = 2; // Matching the number of slide elements inside html

    function updateSlider() {
        sliderWrapper.style.transform = `translateX(-${currentIdx * 50}%)`;
    }

    nextSlide.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % totalSlides;
        updateSlider();
    });

    prevSlide.addEventListener('click', () => {
        currentIdx = (currentIdx - 1 + totalSlides) % totalSlides;
        updateSlider();
    });

    // Optional: Auto slider interval shifting every 5 seconds
    setInterval(() => {
        currentIdx = (currentIdx + 1) % totalSlides;
        updateSlider();
    }, 5000);
});







// --- Sidebar Categories Collapse Toggle ---
const menuItems = document.querySelectorAll('.menu-item > a');

menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const parent = item.parentElement;
        parent.classList.toggle('active');
        
        // Submenu visibility management using native styles
        const submenu = parent.querySelector('.submenu');
        if(submenu) {
            submenu.style.display = submenu.style.display === 'none' ? 'block' : 'none';
        }
    });
});









// --- Contact Form Handling Logic ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form inputs recovery details
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        
        alert(`Thank you, ${name}! Your message regarding "${subject}" has been intercepted simulation-ready.`);
        contactForm.reset();
    });
}