/**
 * Portfolio Website JavaScript Bundle
 * Created by Antigravity AI for Eng. Abdi Fatah Ibrahim
 * 
 * Features:
 * - Premium Preloader Animation
 * - Custom Dynamic Cursor (with hover expansion)
 * - Light/Dark Theme Controller (with system default fallback and local storage retention)
 * - Scroll Progress Tracker, Sticky Navbar & Active Section Highlighting
 * - Typing Text Effect for Hero headers
 * - Scroll Reveal via Intersection Observer (Counters, Skill Progress Bars, Reveal Blocks)
 * - Details Tabs for the About Card
 * - Interactive Portfolio Filters with smooth transitions
 * - Custom Lightbox details modal for Project Cards
 * - Auto-playing infinite Testimonial Slider
 * - Contact Form validation & Toast notifications
 * - Button Click Ripple effects
 * - Back to Top visibility toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. PRELOADER & LOADING BAR
  // ==========================================
  const preloader = document.getElementById('preloader');
  const loaderBar = document.querySelector('.loader-bar');
  const loaderText = document.querySelector('.loader-text');
  
  let progress = 0;
  // Fast progressive simulation to ensure visual loading bar feedback
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 6;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      
      // Delay slightly for smooth visual completion, then fade out preloader
      setTimeout(() => {
        preloader.classList.add('fade-out');
        // Enable interaction by letting mouse move custom cursor immediately after fade out
        initCustomCursor();
      }, 300);
    }
    loaderBar.style.width = `${progress}%`;
    loaderText.textContent = `LOADING ${progress}%`;
  }, 40);


  // ==========================================
  // 2. INTERACTIVE DYNAMIC CURSOR
  // ==========================================
  const cursorDot = document.querySelector('.custom-cursor-dot');
  const cursorOutline = document.querySelector('.custom-cursor-outline');
  
  function initCustomCursor() {
    // Only bind mousemove if it's not a touchscreen device
    if (window.matchMedia('(pointer: fine)').matches) {
      cursorDot.style.opacity = '1';
      cursorOutline.style.opacity = '1';
      
      window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        // Immediate position for cursor center dot
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Outter outline animation using custom physics properties
        cursorOutline.animate({
          left: `${posX}px`,
          top: `${posY}px`
        }, { duration: 250, fill: 'forwards' });
      });

      // Bind mouse enter/leave triggers on clickable/hoverable items
      const hoverTargets = document.querySelectorAll('a, button, input, textarea, select, .interactive-hover, .filter-btn');
      hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
          cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.6)';
          cursorOutline.style.backgroundColor = 'rgba(99, 102, 241, 0.05)';
          cursorOutline.style.borderColor = 'rgba(236, 72, 153, 0.8)';
          cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
        });
        target.addEventListener('mouseleave', () => {
          cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
          cursorOutline.style.backgroundColor = 'transparent';
          cursorOutline.style.borderColor = 'rgba(99, 102, 241, 0.4)';
          cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
      });
    }
  }


  // ==========================================
  // 3. DARK / LIGHT MODE CONTROLLER
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');
  
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.className = 'bg-mesh-dark text-slate-200 antialiased overflow-x-hidden';
      themeIcon.className = 'fas fa-sun text-yellow-400 text-lg transition-transform duration-300 hover:rotate-45';
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.className = 'bg-mesh-light text-slate-800 antialiased overflow-x-hidden';
      themeIcon.className = 'fas fa-moon text-slate-700 text-lg transition-transform duration-300 hover:-rotate-12';
      localStorage.setItem('portfolio-theme', 'light');
    }
  }
  
  // Check localStorage, default to dark if not set (looks premium and fits creative dev portfolio)
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);
  
  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(activeTheme);
  });


  // ==========================================
  // 4. STICKY NAVBAR, PROGRESS BAR & ACTIVE MENU LINKS
  // ==========================================
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    const pageY = window.pageYOffset || document.documentElement.scrollTop;
    
    // Header Sticky Transition
    if (pageY > 40) {
      navbar.classList.add('py-3', 'shadow-xl', 'backdrop-blur-md');
      navbar.classList.remove('py-6');
      if (document.documentElement.classList.contains('dark')) {
        navbar.classList.add('bg-slate-900/80');
      } else {
        navbar.classList.add('bg-white/80');
      }
    } else {
      navbar.classList.add('py-6');
      navbar.classList.remove('py-3', 'shadow-xl', 'backdrop-blur-md', 'bg-slate-900/80', 'bg-white/80');
    }
    
    // Top Page Scroll Progress
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentPercent = (pageY / windowHeight) * 100;
    scrollProgress.style.width = `${currentPercent}%`;
    
    // Active Navigation Highlighting
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 160; // Offset for sticky menu buffer
      const sectionHeight = section.offsetHeight;
      if (pageY >= sectionTop && pageY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('text-indigo-500', 'dark:text-indigo-400', 'font-semibold', 'before:scale-x-100');
      const href = link.getAttribute('href').substring(1);
      if (href === currentSectionId) {
        link.classList.add('text-indigo-500', 'dark:text-indigo-400', 'font-semibold');
      }
    });
  });


  // ==========================================
  // 5. RESPONSIVE MOBILE NAVIGATION MENU
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = menuToggle.querySelector('i');
  
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    
    // Toggle class between hamburger and cross mark
    if (menuIcon.classList.contains('fa-bars')) {
      menuIcon.className = 'fas fa-times text-2xl text-slate-700 dark:text-slate-300';
    } else {
      menuIcon.className = 'fas fa-bars text-2xl text-slate-700 dark:text-slate-300';
    }
  });
  
  // Automatically shut mobile menu drawer when navigation items are clicked
  const mobileNavLinks = mobileMenu.querySelectorAll('a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      menuIcon.className = 'fas fa-bars text-2xl text-slate-700 dark:text-slate-300';
    });
  });


  // ==========================================
  // 6. HERO SECTION TYPING TEXT ANIMATION
  // ==========================================
  const typeText = document.getElementById('typing-text');
  const professions = [
    'Frontend Developer', 
    'Graphic Designer', 
    'UI/UX Designer', 
    'Basic Computer Trainer'
  ];
  
  let currentWordIdx = 0;
  let currentCharIdx = 0;
  let wordDeleting = false;
  let pace = 100;
  
  function animateTyping() {
    const fullWord = professions[currentWordIdx];
    
    if (wordDeleting) {
      typeText.textContent = fullWord.substring(0, currentCharIdx - 1);
      currentCharIdx--;
      pace = 50; // Quicker when backspacing text
    } else {
      typeText.textContent = fullWord.substring(0, currentCharIdx + 1);
      currentCharIdx++;
      pace = 120; // Slower speed while writing out
    }
    
    // Handle word cycles
    if (!wordDeleting && currentCharIdx === fullWord.length) {
      wordDeleting = true;
      pace = 1800; // Pause at typed completion
    } else if (wordDeleting && currentCharIdx === 0) {
      wordDeleting = false;
      currentWordIdx = (currentWordIdx + 1) % professions.length;
      pace = 500; // Rest before launching next professional title
    }
    
    setTimeout(animateTyping, pace);
  }
  // Initialize typing loop
  setTimeout(animateTyping, 1200);


  // ==========================================
  // 7. ABOUT TABS PANEL TOGGLER
  // ==========================================
  const aboutTabs = document.querySelectorAll('.about-tab');
  const tabPanels = document.querySelectorAll('.tab-content');
  
  aboutTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const activePanelId = tab.getAttribute('data-tab');
      
      // Update Tab button states
      aboutTabs.forEach(t => {
        t.classList.remove('active-tab', 'text-indigo-500', 'dark:text-indigo-400', 'font-semibold', 'border-indigo-500', 'dark:border-indigo-400');
        t.classList.add('text-slate-500', 'dark:text-slate-400');
      });
      tab.classList.add('active-tab', 'text-indigo-500', 'dark:text-indigo-400', 'font-semibold', 'border-indigo-500', 'dark:border-indigo-400');
      tab.classList.remove('text-slate-500', 'dark:text-slate-400');
      
      // Toggle Panel content wrappers
      tabPanels.forEach(panel => {
        if (panel.id === activePanelId) {
          panel.classList.remove('hidden');
          // Trigger scroll animations inside the tab context
          const internalReveals = panel.querySelectorAll('.reveal');
          internalReveals.forEach(el => el.classList.add('active'));
        } else {
          panel.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================
  // 8. SCROLL INTERSECTION OBSERVER ACTIONS
  // ==========================================
  
  // General Scroll Reveal Animations
  const revealItems = document.querySelectorAll('.reveal');
  const revealOpts = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        elementObserver.unobserve(entry.target);
      }
    });
  }, revealOpts);
  
  revealItems.forEach(item => elementObserver.observe(item));

  // Statistic Counter Increment Animation
  const statFields = document.querySelectorAll('.stat-number');
  const statOpts = { threshold: 0.5 };
  
  const statisticsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const targetVal = parseInt(item.getAttribute('data-target'), 10);
        let currentNum = 0;
        const cycleDuration = 1800; // ms
        const refreshRate = 16; // ~60 FPS
        const stepAmt = targetVal / (cycleDuration / refreshRate);
        
        const countInterval = setInterval(() => {
          currentNum += stepAmt;
          if (currentNum >= targetVal) {
            item.textContent = targetVal + '+';
            clearInterval(countInterval);
          } else {
            item.textContent = Math.floor(currentNum) + '+';
          }
        }, refreshRate);
        
        statisticsObserver.unobserve(item);
      }
    });
  }, statOpts);
  
  statFields.forEach(field => statisticsObserver.observe(field));

  // Dynamic Skill Progressive Fill Animation
  const skillBarFills = document.querySelectorAll('.skill-bar-fill');
  const skillsOpts = { threshold: 0.2 };
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = targetWidth;
        skillObserver.unobserve(bar);
      }
    });
  }, skillsOpts);
  
  skillBarFills.forEach(bar => skillObserver.observe(bar));


  // ==========================================
  // 9. PORTFOLIO FILTERS AND RENDER MODAL DETAILS
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeFilter = btn.getAttribute('data-filter');
      
      // Update toggle class indicators on categories buttons
      filterBtns.forEach(b => {
        b.classList.remove('bg-indigo-500', 'text-white', 'dark:bg-indigo-600');
        b.classList.add('text-slate-500', 'dark:text-slate-400', 'hover:bg-slate-200/50', 'dark:hover:bg-slate-800/50');
      });
      btn.classList.remove('text-slate-500', 'dark:text-slate-400', 'hover:bg-slate-200/50', 'dark:hover:bg-slate-800/50');
      btn.classList.add('bg-indigo-500', 'text-white', 'dark:bg-indigo-600');
      
      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (activeFilter === 'all' || cardCategory === activeFilter) {
          card.classList.remove('hide');
          card.style.display = 'block';
          // Re-trigger animated reveal entry
          setTimeout(() => {
            card.classList.add('active');
          }, 30);
        } else {
          card.classList.add('hide');
          setTimeout(() => {
            card.style.display = 'none';
          }, 400); // Wait for CSS hide transition to finish
        }
      });
    });
  });

  // Modal / Lightbox Element Binding
  const detailModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTechStack = document.getElementById('modal-tech');
  const modalDemoBtn = document.getElementById('modal-demo');
  const modalGithubBtn = document.getElementById('modal-github');
  
  const viewDetailsBtns = document.querySelectorAll('.view-project-details');
  viewDetailsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const parentCard = btn.closest('.project-card');
      const imgSrc = parentCard.querySelector('img').src;
      const titleText = parentCard.querySelector('h3').textContent;
      const fullDesc = parentCard.getAttribute('data-description');
      const listTech = parentCard.getAttribute('data-technologies');
      const liveLink = parentCard.getAttribute('data-demo-url') || '#';
      const repoLink = parentCard.getAttribute('data-github-url') || '#';
      
      // Update DOM inside details modal dialog box
      modalImg.src = imgSrc;
      modalTitle.textContent = titleText;
      modalDesc.textContent = fullDesc;
      
      // Dynamically generate technology items tags
      modalTechStack.innerHTML = '';
      if (listTech) {
        listTech.split(',').forEach(tech => {
          const itemTag = document.createElement('span');
          itemTag.className = 'px-3 py-1 text-xs font-semibold bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-full';
          itemTag.textContent = tech.trim();
          modalTechStack.appendChild(itemTag);
        });
      }
      
      modalDemoBtn.href = liveLink;
      modalGithubBtn.href = repoLink;
      
      // Show modal backdrop overlays
      detailModal.classList.remove('hidden');
      detailModal.classList.add('flex');
      document.body.style.overflow = 'hidden'; // Keep background page scrolling locked
    });
  });
  
  function dismissModal() {
    detailModal.classList.add('hidden');
    detailModal.classList.remove('flex');
    document.body.style.overflow = ''; // Unlock scrolling
  }
  
  modalCloseBtn.addEventListener('click', dismissModal);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) {
      dismissModal();
    }
  });


  // ==========================================
  // 10. INFINITE TESTIMONIAL SLIDER CAROUSEL
  // ==========================================
  const sliderTrack = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const sliderPrev = document.getElementById('prev-testimonial');
  const sliderNext = document.getElementById('next-testimonial');
  
  let currentSlide = 0;
  const maxSlides = slides.length;
  let autoplayInterval;
  
  function slideTo(index) {
    currentSlide = index;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
  
  function moveToNext() {
    const targetIdx = (currentSlide + 1) % maxSlides;
    slideTo(targetIdx);
  }
  
  function moveToPrev() {
    const targetIdx = (currentSlide - 1 + maxSlides) % maxSlides;
    slideTo(targetIdx);
  }
  
  function setupAutoplay() {
    autoplayInterval = setInterval(moveToNext, 6000);
  }
  
  function resetAutoplay() {
    clearInterval(autoplayInterval);
    setupAutoplay();
  }
  
  sliderNext.addEventListener('click', () => {
    moveToNext();
    resetAutoplay();
  });
  
  sliderPrev.addEventListener('click', () => {
    moveToPrev();
    resetAutoplay();
  });
  
  // Fire off testmonial cycles
  setupAutoplay();


  // ==========================================
  // 11. BUTTON RIPPLE EFFECT GENERATOR
  // ==========================================
  document.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('.btn-ripple');
    
    if (targetBtn) {
      const circle = document.createElement('span');
      const diameter = Math.max(targetBtn.clientWidth, targetBtn.clientHeight);
      const radius = diameter / 2;
      const boundingBox = targetBtn.getBoundingClientRect();
      
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - boundingBox.left - radius}px`;
      circle.style.top = `${e.clientY - boundingBox.top - radius}px`;
      circle.className = 'ripple-span';
      
      const activeRipple = targetBtn.querySelector('.ripple-span');
      if (activeRipple) {
        activeRipple.remove();
      }
      
      targetBtn.appendChild(circle);
    }
  });


  // ==========================================
  // 12. CONTACT FORM HANDLER & SUCCESS TOASTS
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const toastMessage = document.getElementById('toast');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const userName = document.getElementById('form-name').value.trim();
      const userEmail = document.getElementById('form-email').value.trim();
      const mailSubject = document.getElementById('form-subject').value.trim();
      const textMessage = document.getElementById('form-message').value.trim();
      
      // Simple regex pattern for basic email validity
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!userName || !userEmail || !mailSubject || !textMessage) {
        triggerToastNotification('Please fill in all form inputs.', 'error');
        return;
      }
      
      if (!regexEmail.test(userEmail)) {
        triggerToastNotification('Please supply a valid email address.', 'error');
        return;
      }
      
      // Success feedback triggers (Simulates production messaging endpoint success)
      triggerToastNotification('Your message was sent successfully! I will reply shortly.', 'success');
      contactForm.reset();
    });
  }
  
  function triggerToastNotification(alertMsg, statusType = 'success') {
    toastMessage.textContent = alertMsg;
    
    // Style configurations for Toast depending on results state
    if (statusType === 'success') {
      toastMessage.className = 'fixed bottom-5 right-5 px-6 py-4 rounded-xl shadow-2xl text-white font-medium bg-emerald-500/90 backdrop-blur-md border border-emerald-400/20 flex items-center transition-all duration-500 z-50 transform translate-y-0 opacity-100 scale-100';
    } else {
      toastMessage.className = 'fixed bottom-5 right-5 px-6 py-4 rounded-xl shadow-2xl text-white font-medium bg-rose-500/90 backdrop-blur-md border border-rose-400/20 flex items-center transition-all duration-500 z-50 transform translate-y-0 opacity-100 scale-100';
    }
    
    // Automatic timeout removal
    setTimeout(() => {
      toastMessage.classList.add('translate-y-12', 'opacity-0', 'scale-90');
      toastMessage.classList.remove('translate-y-0', 'opacity-100', 'scale-100');
    }, 4500);
  }


  // ==========================================
  // 13. BACK TO TOP BUTTON LOGIC
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    const pagePosition = window.pageYOffset || document.documentElement.scrollTop;
    
    if (pagePosition > 600) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-6');
      backToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-6');
      backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  });

});
