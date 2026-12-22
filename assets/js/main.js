(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-ready');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Dynamic Copyright Year
     ====================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Hero 5-Photo Slideshow & Graceful DK Monogram Fallback
     ====================================================================== */
  const heroSlides = Array.from(document.querySelectorAll('#hero-slideshow .hero-slide'));
  const heroDots = Array.from(document.querySelectorAll('#hero-slide-dots .hero-dot'));
  const archStage = document.querySelector('.arch-stage');

  if (heroSlides.length > 0) {
    let currentSlide = 0;
    let slideTimer = null;
    let isPaused = false;

    heroSlides.forEach((img) => {
      const markMissing = () => img.classList.add('is-missing');
      img.addEventListener('error', markMissing);
      if (img.complete && img.naturalWidth === 0) {
        markMissing();
      }
    });

    const showHeroSlide = (index) => {
      const available = heroSlides
        .map((slide, idx) => (!slide.classList.contains('is-missing') ? idx : -1))
        .filter((idx) => idx !== -1);

      if (available.length === 0) return;

      const targetIndex = available.includes(index)
        ? index
        : available[0];

      currentSlide = targetIndex;

      heroSlides.forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === currentSlide);
      });

      heroDots.forEach((dot, idx) => {
        const active = idx === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    };

    const nextHeroSlide = () => {
      const available = heroSlides
        .map((slide, idx) => (!slide.classList.contains('is-missing') ? idx : -1))
        .filter((idx) => idx !== -1);
      if (available.length <= 1) return;

      const pos = available.indexOf(currentSlide);
      const nextIdx = available[(pos + 1) % available.length];
      showHeroSlide(nextIdx);
    };

    const startSlideshow = () => {
      if (prefersReducedMotion || slideTimer || isPaused || heroSlides.length <= 1) return;
      slideTimer = window.setInterval(nextHeroSlide, 4200);
    };

    const stopSlideshow = () => {
      if (slideTimer) {
        window.clearInterval(slideTimer);
        slideTimer = null;
      }
    };

    heroDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-slide'));
        if (!Number.isNaN(idx)) {
          showHeroSlide(idx);
          stopSlideshow();
          startSlideshow();
        }
      });
    });

    if (archStage) {
      archStage.addEventListener('mouseenter', () => {
        isPaused = true;
        stopSlideshow();
      });
      archStage.addEventListener('mouseleave', () => {
        isPaused = false;
        startSlideshow();
      });
      archStage.addEventListener('focusin', () => {
        isPaused = true;
        stopSlideshow();
      });
      archStage.addEventListener('focusout', (event) => {
        if (!archStage.contains(event.relatedTarget)) {
          isPaused = false;
          startSlideshow();
        }
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopSlideshow();
      } else if (!isPaused) {
        startSlideshow();
      }
    });

    startSlideshow();
  }

  /* 3. Mobile Navigation Drawer
     ====================================================================== */
  const siteHeader = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !isOpen;
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navToggle.getAttribute('aria-expanded') === 'true' &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* 4. Header Scroll Shadow, Smooth Anchor Offset, Active Nav Highlight & Back-to-Top
     ====================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const navSectionIds = ['about', 'experience', 'skills', 'education', 'achievements', 'contact'];
  const trackedSections = navSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const getHeaderHeight = () => {
    const bar = siteHeader ? siteHeader.querySelector('.header-inner') : null;
    return bar ? bar.getBoundingClientRect().height : 76;
  };

  const setActiveNav = (activeId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = activeId && href === `#${activeId}`;
      link.classList.toggle('is-active', Boolean(isMatch));
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  // Explicit smooth-scroll with exact collapsed header height (handles mobile drawer close cleanly)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      if (href === '#top') {
        event.preventDefault();
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setActiveNav(null);
        return;
      }

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      setMenuOpen(false);

      const headerHeight = getHeaderHeight();
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      if (navSectionIds.includes(target.id)) {
        setActiveNav(target.id);
      }

      try {
        history.pushState(null, '', href);
      } catch (_err) {
        // Ignore history restrictions under file://
      }
    });
  });

  let scrollTicking = false;

  const updateOnScroll = () => {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 420;
    }

    if (trackedSections.length > 0) {
      const headerOffset = getHeaderHeight() + 96;
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveNav('contact');
        return;
      }

      let currentId = null;
      for (const section of trackedSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentId = section.id;
        }
      }

      setActiveNav(currentId);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateOnScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* 5. Scroll Reveal Animations (IntersectionObserver)
     ====================================================================== */
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-reveal-delay');
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`;
            }
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* 6. Copy Email Interaction
     ====================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyEmailBtn && copyFeedback) {
    const defaultLabel = copyEmailBtn.querySelector('span');
    let resetTimer = null;

    const fallbackCopy = (text) => {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(tempInput);
      return succeeded;
    };

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'dilamanda24@gmail.com';
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (_err) {
          copied = fallbackCopy(email);
        }
      } else {
        copied = fallbackCopy(email);
      }

      if (resetTimer) {
        window.clearTimeout(resetTimer);
      }

      if (copied) {
        copyFeedback.textContent = `Copied ${email} to clipboard.`;
        if (defaultLabel) {
          defaultLabel.textContent = 'Copied!';
        }
      } else {
        copyFeedback.textContent = `Please copy manually: ${email}`;
      }

      resetTimer = window.setTimeout(() => {
        if (defaultLabel) {
          defaultLabel.textContent = 'Copy email';
        }
        copyFeedback.textContent = '';
      }, 2800);
    });
  }

  /* 7. Accessible Graduation Gallery Lightbox
     ====================================================================== */
  const galleryTiles = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (lightbox && lightboxImg && galleryTiles.length > 0) {
    let activeIndex = 0;
    let lastTrigger = null;

    const showSlide = (index) => {
      activeIndex = (index + galleryTiles.length) % galleryTiles.length;
      const tile = galleryTiles[activeIndex];
      const src = tile.getAttribute('data-lightbox-src') || '';
      const alt = tile.getAttribute('data-lightbox-alt') || '';
      const caption = tile.getAttribute('data-lightbox-caption') || '';

      lightboxImg.src = src;
      lightboxImg.alt = alt;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${galleryTiles.length}`;
    };

    const openLightbox = (index, trigger) => {
      lastTrigger = trigger || null;
      showSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    };

    galleryTiles.forEach((tile, index) => {
      tile.addEventListener('click', () => openLightbox(index, tile));
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => showSlide(activeIndex - 1));
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => showSlide(activeIndex + 1));
    }

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showSlide(activeIndex + 1);
      }
    });
  }
})();
