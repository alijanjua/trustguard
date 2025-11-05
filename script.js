// Responsive navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    // Change toggle icon to X when open, hamburger when closed
    navToggle.textContent = isOpen ? '✖' : '☰';
  });
}

// Contact form validation
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const message = document.querySelector('#message');
    let valid = true;
    // Simple validation checks
    if (!name.value.trim()) {
      valid = false;
      name.classList.add('error');
    } else {
      name.classList.remove('error');
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      valid = false;
      email.classList.add('error');
    } else {
      email.classList.remove('error');
    }
    if (!message.value.trim()) {
      valid = false;
      message.classList.add('error');
    } else {
      message.classList.remove('error');
    }
    if (valid) {
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    } else {
      alert('Please fill out all fields correctly.');
    }
  });
}

// Fade-in on scroll for elements with class "fade-in"
const faders = document.querySelectorAll('.fade-in');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  faders.forEach(fader => observer.observe(fader));
} else {
  // Fallback: if IntersectionObserver not supported, show all elements
  faders.forEach(fader => fader.classList.add('visible'));
}
