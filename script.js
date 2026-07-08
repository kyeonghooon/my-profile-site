// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navBar = document.getElementById('navbar');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navBar.classList.add('shadow-lg', 'shadow-slate-900/50');
    } else {
        navBar.classList.remove('shadow-lg', 'shadow-slate-900/50');
    }
});
