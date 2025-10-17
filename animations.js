// Initialize Particles.js
particlesJS('particles-js', {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: '#ffffff' },
    shape: { type: 'circle' },
    opacity: {
      value: 0.5,
      random: true,
      animation: {
        enable: true,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 3,
      random: true,
      animation: {
        enable: true,
        speed: 2,
        size_min: 0.1,
        sync: false
      }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#ffffff',
      opacity: 0.1,
      width: 1
    },
    move: {
      enable: true,
      speed: 1,
      direction: 'none',
      random: true,
      straight: false,
      out_mode: 'out',
      bounce: false,
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' },
      onclick: { enable: true, mode: 'push' },
      resize: true
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 0.5 } },
      push: { particles_nb: 4 }
    }
  },
  retina_detect: true
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  
  tl.from('.hero-card', {
    duration: 1,
    opacity: 0,
    y: 100,
    rotationX: 20,
    transformOrigin: '50% 50% -100',
    clearProps: 'all'
  })
  .from('.avatar', {
    duration: 0.8,
    scale: 0,
    rotation: 360,
    ease: 'back.out(1.7)',
    clearProps: 'all'
  }, '-=0.5')
  .from('.hero-card h1, .hero-card .lead', {
    duration: 0.8,
    opacity: 0,
    y: 20,
    stagger: 0.2,
    clearProps: 'all'
  }, '-=0.4')
  .from('.hero-actions .btn', {
    duration: 0.6,
    opacity: 0,
    y: 20,
    stagger: 0.2,
    clearProps: 'all'
  }, '-=0.2');
}

// Projects Section Animations
function initProjectAnimations() {
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.projects',
      start: 'top center+=100',
      toggleActions: 'play none none reverse'
    },
    duration: 0.8,
    opacity: 0,
    y: 50,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // Hover effect for project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = x / rect.width - 0.5;
      const yPercent = y / rect.height - 0.5;
      
      gsap.to(card, {
        duration: 0.5,
        rotationY: xPercent * 10,
        rotationX: yPercent * -10,
        ease: 'power1.out',
        transformPerspective: 1000,
        transformOrigin: 'center'
      });
      
      gsap.to(card.querySelector('.project-media'), {
        duration: 0.5,
        x: xPercent * 20,
        y: yPercent * 20,
        ease: 'power1.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        duration: 0.5,
        rotationY: 0,
        rotationX: 0,
        ease: 'power1.out'
      });
      
      gsap.to(card.querySelector('.project-media'), {
        duration: 0.5,
        x: 0,
        y: 0,
        ease: 'power1.out'
      });
    });
  });
}

// Skills Animation
function initSkillsAnimation() {
  const skills = document.querySelectorAll('.skills li');
  skills.forEach((skill, i) => {
    skill.style.setProperty('--i', i);
    
    gsap.from(skill, {
      scrollTrigger: {
        trigger: '.skills',
        start: 'top center+=100'
      },
      duration: 0.6,
      opacity: 0,
      x: -50,
      delay: i * 0.1,
      ease: 'power2.out'
    });
  });
}

// Contact Form Animation
function initContactAnimation() {
  const form = document.querySelector('.contact-form');
  
  gsap.from(form, {
    scrollTrigger: {
      trigger: form,
      start: 'top center+=100'
    },
    duration: 0.8,
    opacity: 0,
    y: 50,
    ease: 'power3.out'
  });

  // Input focus effects
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input, {
        duration: 0.3,
        x: 5,
        borderColor: 'var(--accent1)',
        boxShadow: '0 0 20px rgba(0,229,255,0.2)'
      });
    });

    input.addEventListener('blur', () => {
      gsap.to(input, {
        duration: 0.3,
        x: 0,
        borderColor: 'rgba(255,255,255,0.1)',
        boxShadow: 'none'
      });
    });
  });
}

// Initialize progress bars animation
function initProgressBars() {
  gsap.from('.progress', {
    scrollTrigger: {
      trigger: '.skills-progress',
      start: 'top center+=100',
      end: 'bottom center',
      toggleActions: 'play none none reverse'
    },
    scaleX: 0,
    duration: 1.5,
    ease: 'power2.out',
    stagger: 0.2
  });
}

// Initialize timeline animations
function initTimelineAnimations() {
  // Timeline line drawing animation
  gsap.from('.timeline::before', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top center',
      end: 'bottom center',
      toggleActions: 'play none none reverse'
    },
    scaleY: 0,
    transformOrigin: 'top',
    duration: 1.5,
    ease: 'none'
  });

  // Timeline items animation
  gsap.from('.timeline-item', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top center+=100',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: (index) => index % 2 === 0 ? 50 : -50,
    duration: 1,
    stagger: 0.3,
    ease: 'power2.out'
  });

  // Timeline dots animation
  gsap.from('.timeline-dot', {
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top center+=100',
      toggleActions: 'play none none reverse'
    },
    scale: 0,
    duration: 0.5,
    stagger: 0.3,
    ease: 'back.out(1.7)'
  });
}

// Tech grid animations
function initTechGridAnimations() {
  gsap.from('.tech-item', {
    scrollTrigger: {
      trigger: '.tech-grid',
      start: 'top center+=100'
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: {
      amount: 1,
      grid: 'auto',
      from: 'center'
    },
    ease: 'power2.out'
  });
}

// Custom cursor
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX - 10,
      y: e.clientY - 10,
      duration: 0.2
    });
  });

  // Scale effect on clickable elements
  document.querySelectorAll('a, button, .tech-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursor, {
        scale: 1.5,
        duration: 0.3
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.3
      });
    });
  });
}

// Initialize all animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Preloader animation
  const preloader = document.getElementById('preloader');
  const logo = document.getElementById('preloader-logo');

  function startMainAnimations() {
    initHeroAnimations();
    initProjectAnimations();
    initSkillsAnimation();
    initContactAnimation();
    initProgressBars();
    initTimelineAnimations();
    initTechGridAnimations();
    initCustomCursor();
    // Smooth scroll with GSAP
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          gsap.to(window, {
            duration: 1,
            scrollTo: { y: target, offsetY: 50 },
            ease: 'power3.inOut'
          });
        }
      });
    });
  }

  // Animate logo stroke and scale, then hide preloader
  if (logo && preloader) {
    // prepare stroke animation
    const circle = logo.querySelector('circle');
    if (circle) {
      const length = circle.getTotalLength();
      circle.style.strokeDasharray = length;
      circle.style.strokeDashoffset = length;
      gsap.to(circle, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' });
    }

    gsap.fromTo(logo, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.7)' });

    // after intro, fade out preloader then start main animations
    setTimeout(() => {
      gsap.to(preloader, { opacity: 0, duration: 0.8, onComplete: () => { preloader.style.display = 'none'; startMainAnimations(); } });
    }, 1400);
  } else {
    // fallback: directly start animations
    startMainAnimations();
  }

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
  themeToggle && themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
    // toggle icon
    themeToggle.innerHTML = current === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  });
});