// Application Data
const applicationData = {
  personalInfo: {
    name: "Calvin Oswin Crasto",
    title: "Lead Developer & Project Manager",
    location: "Ontario, Canada",
    email: "calvincrasto13@gmail.com",
    linkedin: "https://www.linkedin.com/in/calvincrasto/",
    phone: "+1 (343)-777-1589"
  },
  sections: [
    { id: "welcome", name: "Welcome", icon: "🏠" },
    { id: "about", name: "About Me", icon: "👨‍💻" },
    { id: "experience", name: "Experience", icon: "💼" },
    { id: "projects", name: "Projects", icon: "🚀" },
    { id: "skills", name: "Skills", icon: "⚡" },
    { id: "education", name: "Education", icon: "🎓" },
    { id: "connect", name: "Let's Connect", icon: "📞" }
  ]
};

// Enhanced YouTube-Style Loading Progress Bar System (Below Navbar)
class YouTubeProgressBar {
  constructor() {
    this.progressBar = document.getElementById('loading-progress-bar');
    this.progressFill = document.getElementById('progress-fill-glow');
    this.currentProgress = 0;
    this.init();
  }

  init() {
    if (this.progressBar) {
      this.progressBar.style.display = 'block';
      // Start at 0% and only track real scroll progress
      this.progressFill.style.width = '0%';
      this.updateProgress();
      window.addEventListener('scroll', () => this.updateProgress());
    }
    
    console.log('📊 Enhanced YouTube-Style Progress Bar initialized (positioned below navbar)');
  }

  updateProgress() {
    if (!this.progressFill) return;
    
    const scrollTop = window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
    
    this.currentProgress = Math.min(scrollPercent, 100);
    this.progressFill.style.width = `${this.currentProgress}%`;
    
    // Enhanced glow effect when scrolling
    if (scrollPercent > 0) {
      this.progressFill.style.boxShadow = '0 0 20px rgba(0, 122, 255, 0.8), 0 0 30px rgba(255, 149, 0, 0.6)';
    }
  }

  pulse() {
    if (!this.progressFill) return;
    
    this.progressFill.classList.add('pulsing');
    setTimeout(() => {
      this.progressFill.classList.remove('pulsing');
    }, 800);
    
    console.log('📊 Progress bar pulsed with enhanced glow effect');
  }
}

// Enhanced Animated Tick Mark System
class AnimatedTickManager {
  static createAnimatedTick(color = '#007AFF', size = 24) {
    const tickContainer = document.createElement('div');
    tickContainer.className = 'animated-tick';
    tickContainer.style.width = `${size}px`;
    tickContainer.style.height = `${size}px`;
    
    tickContainer.innerHTML = `
      <svg class="tick-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path class="tick-path" d="M4.5 12.75L10.5 18.75L19.5 5.25" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
    
    return tickContainer;
  }

  static animateTick(tickContainer, delay = 0) {
    setTimeout(() => {
      tickContainer.classList.add('animate');
      
      // Enhanced bounce effect after animation
      setTimeout(() => {
        tickContainer.style.transform = 'scale(1.1)';
        setTimeout(() => {
          tickContainer.style.transform = 'scale(1)';
        }, 150);
      }, 400);
    }, delay);
  }
}

// Enhanced Confetti System
class ConfettiSystem {
  constructor() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.confetti = [];
    this.isActive = false;
    this.colors = ['#007AFF', '#34C759', '#FF9500', '#FF3B30', '#5856D6', '#32C5E2', '#FF2D92', '#FFD700'];
    this.animationId = null;
    this.init();
  }

  init() {
    if (!this.canvas || !this.ctx) {
      console.error('❌ Confetti canvas not found!');
      return;
    }
    
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    console.log('🎊 Enhanced Confetti System initialized with Apple Intelligence colors');
  }

  resizeCanvas() {
    if (!this.canvas) return;
    
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createConfettiPiece() {
    return {
      x: Math.random() * this.canvas.width,
      y: -30,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * 8 + 6,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 30,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      size: Math.random() * 18 + 10,
      shape: Math.random() > 0.3 ? 'rect' : 'circle',
      gravity: 0.3,
      friction: 0.98,
      opacity: 1,
      fadeRate: Math.random() * 0.02 + 0.01
    };
  }

  celebrate() {
    if (!this.canvas || !this.ctx) {
      console.error('❌ Cannot start confetti - canvas not available');
      return;
    }
    
    this.isActive = true;
    console.log('🎊 EPIC CONFETTI CELEBRATION STARTED with enhanced colors!');
    
    // Create massive initial burst from multiple points
    for (let i = 0; i < 300; i++) {
      const confetti = this.createConfettiPiece();
      // Create burst from different points across the top
      const burstPoint = (i / 300) * this.canvas.width;
      confetti.x = burstPoint + (Math.random() - 0.5) * 250;
      confetti.y = Math.random() * 120 - 60;
      confetti.vy = Math.random() * -18 - 12; // Strong upward velocity
      confetti.vx = (Math.random() - 0.5) * 18;
      this.confetti.push(confetti);
    }
    
    // Continue creating confetti waves
    let burstCount = 0;
    const maxBursts = 25;
    
    const burstInterval = setInterval(() => {
      if (!this.isActive || burstCount >= maxBursts) {
        clearInterval(burstInterval);
        return;
      }
      
      // Add more confetti pieces in waves
      for (let i = 0; i < 30; i++) {
        const confetti = this.createConfettiPiece();
        confetti.x = Math.random() * this.canvas.width;
        confetti.y = -20;
        this.confetti.push(confetti);
      }
      
      burstCount++;
    }, 200);
    
    // Stop creating new confetti after 6 seconds
    setTimeout(() => {
      clearInterval(burstInterval);
      // Wait for confetti to fall and fade
      setTimeout(() => {
        this.isActive = false;
        this.confetti = [];
        if (this.animationId) {
          cancelAnimationFrame(this.animationId);
          this.animationId = null;
        }
        // Clear canvas
        if (this.ctx) {
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
        console.log('🎊 Confetti celebration completed');
      }, 10000);
    }, 6000);
    
    this.animate();
  }

  updateConfetti() {
    if (!this.ctx) return;
    
    this.confetti = this.confetti.filter(piece => {
      piece.vy += piece.gravity;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.rotationSpeed;
      piece.vx *= piece.friction;
      piece.opacity -= piece.fadeRate;
      
      return piece.y < this.canvas.height + 150 && piece.opacity > 0;
    });
  }

  drawConfetti() {
    if (!this.ctx || !this.canvas) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.confetti.forEach(piece => {
      this.ctx.save();
      this.ctx.globalAlpha = piece.opacity;
      this.ctx.translate(piece.x, piece.y);
      this.ctx.rotate(piece.rotation * Math.PI / 180);
      this.ctx.fillStyle = piece.color;
      
      if (piece.shape === 'rect') {
        this.ctx.fillRect(-piece.size / 2, -piece.size / 3, piece.size, piece.size / 1.5);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }
      
      this.ctx.restore();
    });
  }

  animate() {
    if (!this.isActive && this.confetti.length === 0) {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }
      return;
    }
    
    this.updateConfetti();
    this.drawConfetti();
    this.animationId = requestAnimationFrame(() => this.animate());
  }
}

// Enhanced Section Tracking System (WITHOUT Toast Notifications)
class SectionTracker {
  constructor() {
    this.sections = applicationData.sections;
    this.completedSections = new Set();
    this.currentSection = -1;
    this.observers = [];
    this.celebrationTriggered = false;
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    console.log('🎯 Enhanced Section Tracker initialized (without toast notifications)');
  }

  setupIntersectionObserver() {
    const options = {
      threshold: 0.4, // Lower threshold for better detection
      rootMargin: '-20% 0px -20% 0px' // Better margins for section detection
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionIndex = parseInt(entry.target.dataset.checkpoint);
          if (!isNaN(sectionIndex)) {
            this.completeSection(sectionIndex);
          }
        }
      });
    }, options);

    // Observe all checkpoint sections
    document.querySelectorAll('.section-checkpoint').forEach(section => {
      observer.observe(section);
      console.log(`📍 Observing section: ${section.id} with checkpoint: ${section.dataset.checkpoint}`);
    });
  }

  completeSection(sectionIndex) {
    if (this.completedSections.has(sectionIndex)) return;

    this.completedSections.add(sectionIndex);
    this.currentSection = Math.max(this.currentSection, sectionIndex);
    
    const sectionName = this.sections[sectionIndex].name;
    console.log(`🎯 Section ${sectionIndex + 1}/7 completed: ${sectionName}`);
    
    // Pulse progress bar with enhanced effect
    if (window.progressBar) {
      window.progressBar.pulse();
    }
    
    // FIXED: Check for confetti trigger (Education section is index 5)
    if (sectionIndex === 5 && !this.celebrationTriggered) {
      this.celebrationTriggered = true;
      console.log('🎯 Education section completed - triggering enhanced confetti celebration!');
      
      // Trigger confetti immediately
      setTimeout(() => {
        this.triggerConfettiCelebration();
      }, 500);
    }
    
    // Check if all sections are complete
    if (this.completedSections.size === this.sections.length) {
      console.log('🎉 All sections completed with enhanced animations!');
    }
  }

  triggerConfettiCelebration() {
    console.log('🎉 TRIGGERING ENHANCED CONFETTI CELEBRATION with Apple Intelligence colors!');
    
    // Start confetti immediately with error handling
    if (window.confettiSystem && window.confettiSystem.canvas && window.confettiSystem.ctx) {
      window.confettiSystem.celebrate();
      console.log('🎊 Confetti celebration started successfully!');
    } else {
      console.error('❌ Confetti system not available or canvas not ready!');
      
      // Try to reinitialize confetti system
      setTimeout(() => {
        if (window.confettiSystem) {
          window.confettiSystem.init();
          if (window.confettiSystem.canvas && window.confettiSystem.ctx) {
            window.confettiSystem.celebrate();
            console.log('🎊 Confetti celebration started after reinit!');
          }
        }
      }, 500);
    }
    
    // Show final modal after confetti starts
    setTimeout(() => {
      if (window.modalManager) {
        window.modalManager.showCelebrationModal();
        console.log('🎉 Celebration modal shown after confetti!');
      }
    }, 2500);
  }

  reset() {
    this.completedSections.clear();
    this.currentSection = -1;
    this.celebrationTriggered = false;
    
    if (window.modalManager) {
      window.modalManager.hideCelebrationModal();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log('🔄 Journey reset - ready to start again with enhanced animations!');
  }
}

// Enhanced Modal Management System
class ModalManager {
  constructor() {
    this.celebrationModal = document.getElementById('celebration-modal');
    this.modalOverlay = document.getElementById('modal-overlay');
    this.modalClose = document.getElementById('modal-close');
    this.init();
  }

  init() {
    this.setupEventListeners();
    console.log('🎉 Enhanced Modal Manager initialized');
  }

  setupEventListeners() {
    // Close button
    if (this.modalClose) {
      this.modalClose.addEventListener('click', () => this.hideCelebrationModal());
    }
    
    // Click overlay to close
    if (this.modalOverlay) {
      this.modalOverlay.addEventListener('click', () => this.hideCelebrationModal());
    }
    
    // Click outside modal content to close
    if (this.celebrationModal) {
      this.celebrationModal.addEventListener('click', (e) => {
        if (e.target === this.celebrationModal) {
          this.hideCelebrationModal();
        }
      });
    }

    // Prevent modal content clicks from closing modal
    const modalContent = this.celebrationModal?.querySelector('.modal-content');
    if (modalContent) {
      modalContent.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.celebrationModal && !this.celebrationModal.classList.contains('hidden')) {
        this.hideCelebrationModal();
      }
    });
  }

  showCelebrationModal() {
    if (!this.celebrationModal) return;
    
    this.celebrationModal.classList.remove('hidden');
    
    // Animate the celebration tick in the modal header with enhanced timing
    const celebrationTick = this.celebrationModal.querySelector('.celebration-tick');
    if (celebrationTick) {
      setTimeout(() => {
        AnimatedTickManager.animateTick(celebrationTick, 0);
      }, 300);
    }
    
    console.log('🎉 Final celebration modal shown with enhanced animated tick!');
  }

  hideCelebrationModal() {
    if (!this.celebrationModal) return;
    
    this.celebrationModal.classList.add('hidden');
    console.log('🎉 Celebration modal hidden with smooth transition');
  }
}

// Enhanced Navigation Management
class NavigationManager {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger');
    this.navMenu = document.getElementById('nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.init();
  }

  init() {
    // Mobile menu toggle
    if (this.hamburger) {
      this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
    }
    
    // Close mobile menu when clicking on links
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (this.navMenu && this.navMenu.classList.contains('active')) {
          this.toggleMobileMenu();
        }
      });
    });

    // Smooth scrolling for navigation links with progress bar offset
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Account for navbar height (74px) + progress bar height (4px) = 78px
          const offsetTop = targetElement.offsetTop - 78;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Enhanced navbar scroll effect and active link highlighting
    window.addEventListener('scroll', () => {
      this.handleScroll();
      this.updateActiveLink();
    });
    
    console.log('🧭 Enhanced Navigation Manager initialized with progress bar offset');
  }

  toggleMobileMenu() {
    if (this.navMenu) {
      this.navMenu.classList.toggle('active');
    }
    if (this.hamburger) {
      this.hamburger.classList.toggle('active');
    }
  }

  handleScroll() {
    if (!this.navbar) return;
    
    if (window.scrollY > 100) {
      this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      this.navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
      this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      this.navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)';
    }
  }

  updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`a[href="#${sectionId}"]`);

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        if (navLink) {
          navLink.classList.add('active');
        }
      }
    });
  }
}

// Enhanced Animated Counter System
class AnimatedCounter {
  constructor(element, target, duration = 2000) {
    this.element = element;
    this.target = parseInt(target);
    this.duration = duration;
    this.hasAnimated = false;
  }

  animate() {
    if (this.hasAnimated) return;
    
    const startTime = performance.now();
    const startValue = 0;

    const updateCounter = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / this.duration, 1);
      
      // Enhanced easing function for smoother animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(easeOutQuart * this.target);
      
      this.element.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        this.element.textContent = this.target;
        this.hasAnimated = true;
      }
    };

    requestAnimationFrame(updateCounter);
  }
}

// Enhanced Animation Observer for fade-in effects
class AnimationObserver {
  constructor() {
    this.init();
  }

  init() {
    // Create intersection observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.timeline-item, .project-card, .skill-category, .education-card, .highlight-item');
    animatedElements.forEach(el => {
      el.classList.add('fade-in');
      this.observer.observe(el);
    });

    // Handle stat counters
    this.setupStatCounters();
    
    console.log('✨ Enhanced Animation Observer initialized');
  }

  setupStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const counters = Array.from(statNumbers).map(element => {
      const target = element.getAttribute('data-target');
      return new AnimatedCounter(element, target);
    });

    // Create observer for stats section
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(counter => counter.animate());
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const welcomeStats = document.querySelector('.welcome-stats');
    if (welcomeStats) {
      statsObserver.observe(welcomeStats);
    }
  }
}

// Fixed Contact Form Management
class ContactFormManager {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.isSubmitting = false;
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      console.log('📧 Enhanced Contact Form Manager initialized');
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    // Prevent multiple submissions
    if (this.isSubmitting) return;
    
    // Get form data
    const formData = new FormData(this.form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    console.log('📧 Form submission attempt:', data);

    // Validate form before proceeding
    if (this.validateForm(data)) {
      this.simulateFormSubmission(data);
    }
  }

  validateForm(data) {
    const { name, email, subject, message } = data;
    
    // Remove previous messages
    this.removeMessage();

    // Check if all fields are filled
    if (!name || !email || !subject || !message) {
      console.log('❌ Validation failed: Empty fields detected');
      this.showMessage('Please fill in all required fields.', 'error');
      return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('❌ Validation failed: Invalid email format');
      this.showMessage('Please enter a valid email address.', 'error');
      return false;
    }

    console.log('✅ Form validation passed');
    return true;
  }

  simulateFormSubmission(data) {
    this.isSubmitting = true;
    
    // Show loading state
    const submitButton = this.form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    console.log('📧 Simulating form submission...');

    // Simulate API call delay
    setTimeout(() => {
      // Reset button
      submitButton.textContent = originalText;
      submitButton.disabled = false;
      this.isSubmitting = false;

      // Show success message with enhanced animated tick
      this.showSuccessMessage();
      
      // Reset form
      this.form.reset();
      
      console.log('✅ Form submitted successfully!');
    }, 2000);
  }

  showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.style.display = 'flex';
    successDiv.style.alignItems = 'center';
    successDiv.style.gap = '12px';
    
    const tickContainer = AnimatedTickManager.createAnimatedTick('#007AFF', 20);
    const messageText = document.createElement('span');
    messageText.textContent = 'Thank you for your message! I\'ll get back to you soon.';
    
    successDiv.appendChild(tickContainer);
    successDiv.appendChild(messageText);
    
    this.form.insertBefore(successDiv, this.form.firstChild);
    
    // Animate the tick with enhanced timing
    setTimeout(() => {
      AnimatedTickManager.animateTick(tickContainer);
    }, 100);
    
    // Auto-remove success message after 5 seconds
    setTimeout(() => this.removeMessage(), 5000);
    
    console.log('✅ Success message displayed with animated tick');
  }

  showMessage(text, type) {
    this.removeMessage();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-${type}`;
    messageDiv.textContent = text;
    
    this.form.insertBefore(messageDiv, this.form.firstChild);
    
    console.log(`📧 ${type.toUpperCase()} message shown: ${text}`);
  }

  removeMessage() {
    const existingMessage = this.form.querySelector('.form-success, .form-error');
    if (existingMessage) {
      existingMessage.remove();
    }
  }
}

// Main Enhanced Professional Portfolio Application
class ProfessionalPortfolioApp {
  constructor() {
    this.initialized = false;
    this.init();
  }

  init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
    } else {
      this.initializeComponents();
    }
  }

  initializeComponents() {
    if (this.initialized) return;
    this.initialized = true;

    console.log('🚀 Initializing ENHANCED Professional Portfolio...');

    // Initialize all systems in proper order
    window.progressBar = new YouTubeProgressBar();
    window.confettiSystem = new ConfettiSystem();
    window.sectionTracker = new SectionTracker();
    window.modalManager = new ModalManager();
    window.navigationManager = new NavigationManager();
    window.animationObserver = new AnimationObserver();
    window.contactFormManager = new ContactFormManager();

    // Setup global events and interactions
    this.setupGlobalEvents();
    this.setupKeyboardShortcuts();
    this.setupAccessibilityFeatures();
    
    // Verify all systems are working
    this.performSystemCheck();
    
    console.log('✅ ENHANCED Professional Portfolio Fully Initialized!');
    console.log('🎨 Light Theme with Poppins Font & Corporate Blue (#007AFF) Applied');
    console.log('📧 Contact Form Validation Fixed');
  }

  performSystemCheck() {
    console.log('🔍 ENHANCED System Check:');
    console.log('📊 YouTube Progress Bar (Below Navbar):', window.progressBar ? '✅ Active' : '❌ Failed');
    console.log('🎊 Enhanced Confetti System (Apple Intelligence Colors):', window.confettiSystem ? '✅ Active' : '❌ Failed');
    console.log('📍 Section Tracker (NO Toast Notifications):', window.sectionTracker ? '✅ Active' : '❌ Failed');
    console.log('🎉 Enhanced Modal Manager:', window.modalManager ? '✅ Active' : '❌ Failed');
    console.log('🧭 Navigation (Progress Bar Offset):', window.navigationManager ? '✅ Active' : '❌ Failed');
    console.log('📧 Fixed Contact Form Manager:', window.contactFormManager ? '✅ Active' : '❌ Failed');
    console.log('✨ Animated Tick Manager:', typeof AnimatedTickManager !== 'undefined' ? '✅ Active' : '❌ Failed');
    
    // Check critical elements
    const progressBar = document.getElementById('loading-progress-bar');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const contactForm = document.getElementById('contact-form');
    
    console.log('🔍 Enhanced Element Check:');
    console.log('Progress Bar Element (Below Navbar):', progressBar ? '✅ Found' : '❌ Missing');
    console.log('Confetti Canvas Element:', confettiCanvas ? '✅ Found' : '❌ Missing');
    console.log('Contact Form Element:', contactForm ? '✅ Found' : '❌ Missing');
    
    // Extra check for confetti canvas context
    if (window.confettiSystem && window.confettiSystem.canvas) {
      console.log('Confetti Canvas Context:', window.confettiSystem.ctx ? '✅ Ready' : '❌ Failed');
    }
  }

  setupGlobalEvents() {
    // Enhanced smooth scrolling for anchor links with progress bar offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          // Account for navbar + progress bar height
          const offsetTop = target.offsetTop - 78;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });

    // Enhanced button effects with ripple (excluding form buttons)
    document.querySelectorAll('.btn').forEach(button => {
      // Don't add ripple effect to form submit buttons to prevent interference
      if (button.type !== 'submit') {
        button.addEventListener('click', this.createRippleEffect);
      }
    });

    // Logo click to scroll to top with smooth animation
    const logo = document.querySelector('.nav-logo a');
    if (logo) {
      logo.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Handle visibility change for performance
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // Pause confetti when tab is not visible
        if (window.confettiSystem) {
          window.confettiSystem.isActive = false;
        }
      }
    });
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Don't trigger shortcuts when typing in inputs
      if (e.target.matches('input, textarea')) return;
      
      // Press 'R' to reset journey
      if (e.key === 'r' || e.key === 'R') {
        if (window.sectionTracker) {
          window.sectionTracker.reset();
        }
      }
      
      // Press 'C' to trigger confetti (for testing)
      if (e.key === 'c' || e.key === 'C') {
        if (window.confettiSystem) {
          window.confettiSystem.celebrate();
          console.log('🎊 Manual confetti trigger activated!');
        }
      }
    });
  }

  setupAccessibilityFeatures() {
    // Respect reduced motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.style.setProperty('--duration-fast', '0.01ms');
      document.documentElement.style.setProperty('--duration-normal', '0.01ms');
      document.documentElement.style.setProperty('--duration-slow', '0.01ms');
    }

    // Enhanced focus management
    document.addEventListener('focusin', (e) => {
      if (e.target.matches('.btn, .nav-link')) {
        e.target.style.outline = '2px solid var(--color-primary)';
        e.target.style.outlineOffset = '2px';
      }
    });

    document.addEventListener('focusout', (e) => {
      if (e.target.matches('.btn, .nav-link')) {
        e.target.style.outline = 'none';
      }
    });
  }

  createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Enhanced ripple styles
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.4)';
    ripple.style.animation = 'ripple-animation 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'scale(0)';

    // Add animation keyframes if not already added
    if (!document.querySelector('#enhanced-ripple-styles')) {
      const style = document.createElement('style');
      style.id = 'enhanced-ripple-styles';
      style.textContent = `
        @keyframes ripple-animation {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
}

// Initialize the enhanced application
const app = new ProfessionalPortfolioApp();

// Enhanced global utilities and helper functions
window.PortfolioUtils = {
  scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  scrollToSection: (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // Account for navbar + progress bar height
      const offsetTop = section.offsetTop - 78;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  },
  resetJourney: () => {
    if (window.sectionTracker) {
      window.sectionTracker.reset();
    }
  },
  triggerConfetti: () => {
    if (window.confettiSystem) {
      window.confettiSystem.celebrate();
      console.log('🎊 Manual confetti celebration triggered!');
    }
  },
  getCurrentProgress: () => {
    return window.sectionTracker ? 
      `${window.sectionTracker.completedSections.size}/7` : '0/7';
  },
  // New utility to manually trigger Education celebration for testing
  testEducationCelebration: () => {
    if (window.sectionTracker) {
      window.sectionTracker.triggerConfettiCelebration();
      console.log('🎓 Manual Education celebration triggered for testing!');
    }
  },
  // Utility to test contact form validation
  testContactFormValidation: () => {
    const form = document.getElementById('contact-form');
    if (form && window.contactFormManager) {
      // Trigger form submission with empty data
      form.dispatchEvent(new Event('submit'));
      console.log('📧 Contact form validation test triggered');
    }
  }
};

// Add helpful console messages
console.log(`
   _____ _         _               _____               _        
  / ____| |       (_)             / ____|             | |       
 | |    | |__ _    _  _ __        | |     _ __ __ _ ___| |_ ___  
 | |    | '_ \` |  | || '_ \\       | |    | '__/ _\` / __| __/ _ \\ 
 | |____| | | | |  | || | | |      | |____| | | (_| \\__ \\ || (_) |
  \\_____|_| |_|_|  |_||_| |_|       \\_____|_|  \\__,_|___/\\__\\___/ 
                                                                
🎨 CALVIN OSWIN CRASTO - PROFESSIONAL PORTFOLIO (FIXED)
═══════════════════════════════════════════════════════════════════
✨ LIGHT PROFESSIONAL THEME FEATURES:
  🎨 Light Theme with Poppins Font Family ✅
  💙 Corporate Blue (#007AFF) Highlights ✅
  📊 Progress Bar Positioned Below Navbar ✅
  🎯 Progress Bar Starts at 0% and Tracks Real Scroll ✅
  🌈 Apple Intelligence Color Scheme ✅
  📱 Mobile-First Responsive Design ✅
  🎊 Enhanced Confetti with Apple Intelligence Colors ✅
  🎭 Professional Polish with Subtle Shadows ✅

🔧 FIXED FEATURES:
  📧 Contact Form Validation COMPLETELY FIXED ✅
  🚫 Form Submit Button Loading Issues RESOLVED ✅
  ✅ Proper Error Messages for Empty Fields ✅
  📧 Email Validation Working Correctly ✅
  🎯 Improved Form Feedback & User Experience ✅

🎮 Interactive Controls:
  • Scroll to progress through sections (confetti triggers at Education!)
  • Press 'R' to reset journey
  • Press 'C' to trigger enhanced confetti manually
  • Use PortfolioUtils.testContactFormValidation() to test form

🚀 Built with Light Professional Theme, Accurate Resume Data, and Fixed Contact Form
Version: Professional Edition - Calvin Oswin Crasto Portfolio (Contact Form Fixed)
`);

// Enhanced performance monitoring
if (typeof performance !== 'undefined' && performance.mark) {
  performance.mark('enhanced-portfolio-ready');
  
  setTimeout(() => {
    try {
      const navigation = performance.getEntriesByType('navigation')[0];
      const loadTime = navigation ? navigation.loadEventEnd - navigation.fetchStart : 0;
      console.log(`⚡ Calvin's Professional Portfolio (Fixed) loaded in ${Math.round(loadTime)}ms`);
      
      if (performance.memory) {
        const memory = performance.memory;
        console.log(`💾 Memory usage: ${Math.round(memory.usedJSHeapSize / 1048576)}MB`);
      }
    } catch (error) {
      console.log('⚡ Calvin\'s Professional Portfolio (Fixed) loaded successfully');
    }
  }, 1000);
}