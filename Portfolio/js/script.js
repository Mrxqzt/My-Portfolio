// ------------------------------
// Professional Portfolio JS
// ------------------------------

// Smooth scroll navigation
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault(); // prevent default jump
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        } else {
            // fallback to normal navigation
            window.location.href = this.href;
        }
    });
});

// Contact form validation
function validateForm() {
    const name = document.forms['contactForm']['name'].value.trim();
    const email = document.forms['contactForm']['email'].value.trim();
    const message = document.forms['contactForm']['message'].value.trim();

    if (name === '' || email === '' || message === '') {
        alert("⚠ Please fill out all fields.");
        return false;
    }

    if (!email.includes('@') || !email.includes('.')) {
        alert("⚠ Please enter a valid email address.");
        return false;
    }

    alert("✅ Message sent successfully!");
    return true;
}

// Fade-in effect on scroll
const fadeElements = document.querySelectorAll('.container');

fadeElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
});

window.addEventListener('scroll', () => {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        }
    });
});