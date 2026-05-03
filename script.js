/**
 * UNBANDHQ - Digital Recovery & Account Solutions
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const sections = document.querySelectorAll('section[id]');
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');

  // ============================================
  // Header Scroll Effect
  // ============================================
  function handleScroll() {
    const scrollY = window.scrollY;
    
    // Header background
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Back to top button
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    
    // Active nav link based on scroll position
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  // ============================================
  // Mobile Menu Toggle
  // ============================================
  menuToggle.addEventListener('click', function() {
    this.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (nav.classList.contains('active') && 
        !nav.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // Back to Top
  // ============================================
  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ============================================
  // Intersection Observer for Animations
  // ============================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(el => observer.observe(el));

  // ============================================
  // Contact Form Handling
  // ============================================
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const service = formData.get('service');
      const message = formData.get('message');
      
      // Basic validation
      if (!name || !email || !message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
      }
      
      // Show success message
      showNotification('Thank you! Your message has been sent. We will contact you shortly.', 'success');
      
      // Reset form
      contactForm.reset();
      
      // In a real implementation, you would send the data to a server here
      // Example: fetch('/api/contact', { method: 'POST', body: formData })
    });
  }

  // ============================================
  // Notification System
  // ============================================
  function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
      <span>${message}</span>
    `;
    
    // Styles
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      left: 50%;
      transform: translateX(-50%) translateY(-20px);
      background: ${type === 'success' ? 'rgba(37, 211, 102, 0.95)' : 'rgba(239, 68, 68, 0.95)'};
      color: white;
      padding: 14px 24px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.95rem;
      font-weight: 500;
      z-index: 10000;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      opacity: 0;
      transition: all 0.4s ease;
      max-width: 90%;
      width: auto;
      min-width: 300px;
      justify-content: center;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(-50%) translateY(0)';
    });
    
    // Remove after delay
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(-50%) translateY(-20px)';
      setTimeout(() => notification.remove(), 400);
    }, 4000);
  }

  // ============================================
  // Parallax Effect for Hero Orbs
  // ============================================
  const heroSection = document.querySelector('.hero');
  const orbs = document.querySelectorAll('.gradient-orb');
  
  if (heroSection && !window.matchMedia('(pointer: coarse)').matches) {
    window.addEventListener('scroll', function() {
      const scrolled = window.scrollY;
      const heroHeight = heroSection.offsetHeight;
      
      if (scrolled < heroHeight) {
        orbs.forEach((orb, index) => {
          const speed = 0.1 + (index * 0.05);
          const yPos = scrolled * speed;
          orb.style.transform = `translateY(${yPos}px)`;
        });
      }
    }, { passive: true });
  }

  // ============================================
  // Card Hover Glow Effect (Mouse tracking)
  // ============================================
  const cards = document.querySelectorAll('.service-card, .why-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ============================================
  // Typing Effect for Hero Title (Optional enhancement)
  // ============================================
  // Uncomment below to enable typing effect
  /*
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const originalText = heroTitle.innerHTML;
    const textOnly = heroTitle.textContent;
    heroTitle.innerHTML = '';
    
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < textOnly.length) {
        heroTitle.textContent += textOnly.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
        heroTitle.innerHTML = originalText;
      }
    }, 50);
  }
  */

  console.log('UNBANDHQ website loaded successfully');
});
