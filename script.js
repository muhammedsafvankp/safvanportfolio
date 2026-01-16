// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); // Close menu on mobile click

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.section-title, .about-text, .stat-card, .skill-category, .contact-card');
hiddenElements.forEach((el) => {
    el.classList.add('hidden');
    observer.observe(el);
});

// Optional: Dynamic Title Effect (simple version)
const roleElement = document.querySelector('.role');
const roles = ['Library Professional', 'Information Specialist', 'Knowledge Curator'];
let roleIndex = 0;

// Uncomment to enable rotating text
/*
setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.style.opacity = 0;
    setTimeout(() => {
        roleElement.textContent = roles[roleIndex];
        roleElement.style.opacity = 1;
    }, 500);
}, 3000);
*/
