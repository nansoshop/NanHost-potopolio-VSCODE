// Animasi scroll halus untuk navbar
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Scroll Progress Bar (for fallback if JS is disabled inline)
window.addEventListener('scroll', function() {
  const scrollBar = document.getElementById('scroll-progress');
  if(scrollBar) {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollBar.style.width = scrolled + '%';
  }
});

// Custom Cursor (for fallback if JS is disabled inline)
const cursor = document.getElementById('customCursor');
if(cursor) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a,button,.btn,.project-card').forEach(el => {
    el.addEventListener('mouseenter',()=>cursor.classList.add('active'));
    el.addEventListener('mouseleave',()=>cursor.classList.remove('active'));
  });
}

// Enhanced UI interactions with animations
document.addEventListener('DOMContentLoaded', () => {
  // Nav toggle for mobile with animation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.classList.toggle('active');
    });
  }

  // Smooth scroll with progress indication
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          // Add animation class
          target.classList.add('section-focus');
          target.scrollIntoView({behavior: 'smooth', block: 'start'});
          // Remove animation class after animation
          setTimeout(() => target.classList.remove('section-focus'), 1000);
        }
        // close mobile nav after click with animation
        if (nav && nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.classList.remove('active');
        }
      }
    });
  });

  // Enhanced reveal on scroll with stagger effect
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger delay based on element index
        setTimeout(() => {
          entry.target.classList.add('visible');
          // Add extra animation class based on element type
          if (entry.target.classList.contains('card')) {
            entry.target.classList.add('card-reveal');
          } else if (entry.target.classList.contains('hero-card')) {
            entry.target.classList.add('hero-reveal');
          }
        }, index * 100); // 100ms stagger between elements
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px'
  });

  // Observe all elements that should animate
  document.querySelectorAll('.reveal, .card, .hero-card').forEach(el => observer.observe(el));

  // Typing animation for hero text (if exists)
  const heroText = document.querySelector('.hero-card h1');
  if (heroText) {
    const text = heroText.textContent;
    heroText.innerHTML = '';
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroText.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    setTimeout(typeWriter, 500); // Start after a small delay
  }

  // Animate skill items on hover
  document.querySelectorAll('.skills li').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(10px)';
    });
    skill.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
  });
});
