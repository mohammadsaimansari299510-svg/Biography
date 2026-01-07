
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initPageTransitions();
});

/* --- 1. Scroll Animations (Intersection Observer) --- */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Trigger when 15% of element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  animatedElements.forEach(el => observer.observe(el));
}

/* --- 2. Page Transitions --- */
function initPageTransitions() {
  // Create overlay if it doesn't exist
  if (!document.querySelector('.page-transition-overlay')) {
    const overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    document.body.appendChild(overlay);
  }

  const overlay = document.querySelector('.page-transition-overlay');

  // Handle Internal Links
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Ignore external links, anchors on same page, or special protocols
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;

      // Check if it's a local link (relative or same domain)
      const targetUrl = new URL(href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;

      e.preventDefault();
      
      // Fade out
      overlay.classList.add('active');

      // Navigate after animation
      setTimeout(() => {
        window.location.href = href;
      }, 400); // Match CSS transition duration
    });
  });

  // Fade in on page load (ensure overlay is removed if it was cached or stuck)
  window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        overlay.classList.remove('active');
      }
  });
}
