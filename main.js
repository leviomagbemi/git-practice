// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Subtle fade-in animation on scroll
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
    }
  });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transition = 'opacity 0.5s ease';
  observer.observe(section);
});

// Newsletter form handling
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    const messageEl = document.getElementById('newsletterMessage');
    
    // Simulate form submission
    messageEl.style.color = '#4CAF50';
    messageEl.textContent = 'Thank you for subscribing!';
    
    // Reset form
    newsletterForm.reset();
    
    // Clear message after 4 seconds
    setTimeout(() => {
      messageEl.textContent = '';
    }, 4000);
  });
}