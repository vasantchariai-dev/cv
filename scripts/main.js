/**
 * Vasant Chari Personal Website
 * Interactive features with Scandinavian railway poster aesthetic
 */

// ==========================================================================
// Theme Toggle (Railway Signal)
// ==========================================================================

const initThemeToggle = () => {
  const toggle = document.getElementById('theme-toggle');
  const toggleLabel = document.getElementById('toggle-label');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  // Check for saved theme preference or use system preference
  const getTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return prefersDark.matches ? 'dark' : 'light';
  };

  // Update label text
  const updateLabel = (theme) => {
    if (toggleLabel) {
      toggleLabel.textContent = theme === 'dark' ? 'Night' : 'Day';
    }
  };

  // Set theme
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateLabel(theme);
  };

  // Initialize theme
  setTheme(getTheme());

  // Toggle theme on button click
  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });

  // Listen for system preference changes
  prefersDark.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
};

// ==========================================================================
// Scroll-Triggered Train Animation
// ==========================================================================

const initTrainAnimation = () => {
  const train = document.querySelector('.train-container');
  const stations = document.querySelectorAll('.station');

  if (!train) return;

  let lastScrollPosition = 0;
  let ticking = false;

  const updateTrainPosition = () => {
    // Calculate scroll percentage
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.pageYOffset;
    const scrollPercent = scrollHeight > 0 ? scrolled / scrollHeight : 0;

    // Check if mobile (horizontal) or desktop (vertical)
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // Horizontal movement on mobile (5% to 85% of viewport width)
      const trackStart = 5;
      const trackEnd = 85;
      const trainPosition = trackStart + (scrollPercent * (trackEnd - trackStart));
      train.style.left = `${trainPosition}%`;
      train.style.top = '50%';
      train.style.transform = 'translate(0, -50%)';
    } else {
      // Vertical movement on desktop (10% to 90% of viewport height)
      const trackStart = 10;
      const trackEnd = 90;
      const trainPosition = trackStart + (scrollPercent * (trackEnd - trackStart));
      train.style.top = `${trainPosition}vh`;
      train.style.left = '50%';
      train.style.transform = 'translateX(-50%)';

      // Highlight nearest station (desktop only)
      stations.forEach((station) => {
        const stationTop = parseFloat(station.style.top);
        const distance = Math.abs(stationTop - trainPosition);

        if (distance < 5) {
          station.classList.add('active');
        } else {
          station.classList.remove('active');
        }
      });
    }

    ticking = false;
  };

  const onScroll = () => {
    lastScrollPosition = window.pageYOffset;

    if (!ticking) {
      window.requestAnimationFrame(updateTrainPosition);
      ticking = true;
    }
  };

  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!prefersReducedMotion.matches) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTrainPosition, { passive: true });
    updateTrainPosition(); // Initial position
  }
};

// ==========================================================================
// Train Whistle Easter Egg
// ==========================================================================

const initTrainWhistle = () => {
  const train = document.querySelector('.train-container');
  if (!train) return;

  let lastWhistleTime = 0;
  const cooldownMs = 3000; // 3 second cooldown

  train.addEventListener('click', () => {
    const now = Date.now();

    // Check cooldown
    if (now - lastWhistleTime < cooldownMs) return;

    lastWhistleTime = now;

    // Try to play audio if file exists
    const audio = new Audio('assets/sounds/whistle.mp3');
    audio.volume = 0.3;

    audio.play().catch(() => {
      // If audio doesn't exist or fails to play, show visual feedback
      console.log('🚂 Choo choo!');
    });

    // Visual feedback
    train.style.transform = 'translateX(-50%) scale(1.1)';
    setTimeout(() => {
      train.style.transform = 'translateX(-50%) scale(1)';
    }, 200);
  });

  // Add visual hint on hover
  train.setAttribute('title', 'Click for a surprise! 🚂');
};

// ==========================================================================
// Load Currently Section from JSON
// ==========================================================================

const loadCurrentlySection = async () => {
  const list = document.getElementById('currently-list');
  if (!list) return;

  try {
    const response = await fetch('data/currently.json');
    if (!response.ok) throw new Error('Failed to load currently.json');

    const data = await response.json();

    list.innerHTML = data.items.map(item => `<li>${item}</li>`).join('');
  } catch (error) {
    // Fallback to default content if JSON fails to load
    console.warn('Could not load currently.json, using fallback content');
    list.innerHTML = `
      <li>"The Power Broker" by Robert Caro</li>
      <li>The sociology of railways</li>
      <li>AI in general</li>
    `;
  }
};

// ==========================================================================
// Last Updated Timestamp
// ==========================================================================

const initLastUpdated = () => {
  const element = document.getElementById('last-updated');
  if (!element) return;

  // You can manually update this date, or use build tools to inject it
  const lastModified = document.lastModified;
  const date = new Date(lastModified);

  // Format: "23 January 2026"
  const formatted = date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  element.textContent = formatted;
};

// ==========================================================================
// Smooth Scroll for Links
// ==========================================================================

const initSmoothScroll = () => {
  // Only apply smooth scroll if user hasn't requested reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) return;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
};

// ==========================================================================
// Keyboard Navigation Enhancement
// ==========================================================================

const initKeyboardNav = () => {
  // Add keyboard shortcut for theme toggle (Ctrl/Cmd + D)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
      e.preventDefault();
      document.getElementById('theme-toggle').click();
    }
  });
};

// ==========================================================================
// Performance Observer (Optional)
// ==========================================================================

const initPerformanceLogging = () => {
  if ('PerformanceObserver' in window && window.location.hostname === 'localhost') {
    // Log performance metrics in development
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.renderTime || entry.loadTime);
        }
      }
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }
};

// ==========================================================================
// Initialize All Features
// ==========================================================================

const init = () => {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
    return;
  }

  // Initialize all features
  initThemeToggle();
  initTrainAnimation();
  initTrainWhistle();
  loadCurrentlySection();
  initLastUpdated();
  initSmoothScroll();
  initKeyboardNav();
  initPerformanceLogging();

  console.log('🚂 All aboard! Website initialized.');
};

// Start the application
init();
