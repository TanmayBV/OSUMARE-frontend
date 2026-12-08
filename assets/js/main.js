/* ==========================================================================
   Osumare Real Estate Landing Page — Interactive Modules
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.OSUMARE_DATA || {};
  document.documentElement.classList.add('js-ready');

  /* 1. Sticky Header, Scroll Progress Bar & Back-to-Top */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;

    if (progressBar) progressBar.style.width = percent + '%';
    if (header) header.classList.toggle('shadow-md', scrollTop > 16);
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('hidden', scrollTop < 480);
      backToTopBtn.classList.toggle('inline-flex', scrollTop >= 480);
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const menuIcon = document.getElementById('mobile-menu-icon');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav || !menuIcon) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.classList.toggle('hidden', !open);
    menuIcon.textContent = open ? 'close' : 'menu';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* 3. Scroll-Spy Active Nav Links & Reveal-on-Scroll */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const trackedSections = ['about', 'services', 'insights', 'expertise', 'work', 'faq']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal-section').forEach(function (el) {
      revealObserver.observe(el);
    });

    const spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(function (link) {
          const matches = link.getAttribute('href') === '#' + id;
          link.setAttribute('aria-current', matches ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    trackedSections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  } else {
    document.querySelectorAll('.reveal-section').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* 4. Service Offerings Category Filter & Deliverable Modal */
  const filterButtons = Array.from(document.querySelectorAll('.service-filter-btn'));
  const serviceCards = Array.from(document.querySelectorAll('.service-card'));
  const filterStatus = document.getElementById('service-filter-status');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const category = btn.getAttribute('data-service-filter');
      let visibleCount = 0;

      filterButtons.forEach(function (other) {
        const active = other === btn;
        other.setAttribute('aria-pressed', String(active));
        other.classList.toggle('bg-light-primary', active);
        other.classList.toggle('text-light-on-primary', active);
        other.classList.toggle('shadow-sm', active);
        other.classList.toggle('bg-light-surface', !active);
        other.classList.toggle('text-light-on-surface-variant', !active);
        other.classList.toggle('border', !active);
        other.classList.toggle('border-light-surface-container-high', !active);
      });

      serviceCards.forEach(function (card) {
        const matches = category === 'all' || card.getAttribute('data-service-category') === category;
        card.classList.toggle('hidden', !matches);
        if (matches) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = 'Showing ' + visibleCount + ' service ' + (visibleCount === 1 ? 'offering.' : 'offerings.');
      }
    });
  });

  const serviceModal = document.getElementById('service-modal');
  const serviceModalClose = document.getElementById('service-modal-close');
  const serviceModalCta = document.getElementById('service-modal-cta');
  const contactServiceSelect = document.getElementById('contact-service');
  const contactNameInput = document.getElementById('contact-name');
  let lastServiceTrigger = null;
  let activeModalServiceTitle = '';

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.add('hidden');
    serviceModal.classList.remove('flex');
    if (lastServiceTrigger) lastServiceTrigger.focus();
  }

  document.querySelectorAll('[data-open-service]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const key = trigger.getAttribute('data-open-service');
      const info = DATA.services && DATA.services[key];
      if (!info || !serviceModal) return;

      lastServiceTrigger = trigger;
      activeModalServiceTitle = info.title;
      document.getElementById('service-modal-icon').textContent = info.icon;
      document.getElementById('service-modal-category').textContent = info.category;
      document.getElementById('service-modal-title').textContent = info.title;
      document.getElementById('service-modal-summary').textContent = info.summary;
      document.getElementById('service-modal-metric').textContent = info.metric;

      const listEl = document.getElementById('service-modal-deliverables');
      listEl.innerHTML = '';
      info.deliverables.forEach(function (item) {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2';
        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'check_circle';
        const txt = document.createElement('span');
        txt.textContent = item;
        li.appendChild(icon);
        li.appendChild(txt);
        listEl.appendChild(li);
      });

      serviceModal.classList.remove('hidden');
      serviceModal.classList.add('flex');
      serviceModalClose.focus();
    });
  });

  if (serviceModalClose && serviceModal) {
    serviceModalClose.addEventListener('click', closeServiceModal);
    serviceModal.addEventListener('click', function (e) {
      if (e.target === serviceModal) closeServiceModal();
    });
  }

  if (serviceModalCta) {
    serviceModalCta.addEventListener('click', function () {
      if (contactServiceSelect && activeModalServiceTitle) {
        contactServiceSelect.value = activeModalServiceTitle;
      }
      closeServiceModal();
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
        setTimeout(function () {
          if (contactNameInput) contactNameInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  }

  /* 5. Digital Landscape Interactive Insight Tabs */
  const insightTabs = Array.from(document.querySelectorAll('.insight-tab'));
  const insightTitle = document.getElementById('insight-title');
  const insightBadge = document.getElementById('insight-badge');
  const insightDesc = document.getElementById('insight-desc');
  const insightCta = document.getElementById('insight-cta');

  function selectInsightTab(tab) {
    const key = tab.getAttribute('data-insight-key');
    const detail = DATA.insights && DATA.insights[key];
    if (!detail) return;

    insightTabs.forEach(function (item) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.classList.toggle('border-2', selected);
      item.classList.toggle('border-light-primary', selected);
      item.classList.toggle('shadow-md', selected);
      item.classList.toggle('border', !selected);
      item.classList.toggle('border-light-surface-container-high', !selected);
      item.classList.toggle('shadow-sm', !selected);

      const iconWrap = item.querySelector('.insight-icon');
      if (iconWrap) {
        iconWrap.classList.toggle('bg-light-primary', selected);
        iconWrap.classList.toggle('text-light-on-primary', selected);
        iconWrap.classList.toggle('bg-light-surface-container-low', !selected);
        iconWrap.classList.toggle('text-light-primary', !selected);
      }
    });

    if (insightTitle) insightTitle.textContent = detail.title;
    if (insightBadge) insightBadge.textContent = detail.badge;
    if (insightDesc) insightDesc.textContent = detail.desc;
    if (insightCta) insightCta.setAttribute('data-prefill-service', detail.service);
  }

  insightTabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectInsightTab(tab);
    });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = insightTabs[(index + 1) % insightTabs.length];
        next.focus();
        selectInsightTab(next);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = insightTabs[(index - 1 + insightTabs.length) % insightTabs.length];
        prev.focus();
        selectInsightTab(prev);
      }
    });
  });

  if (insightCta && contactServiceSelect) {
    insightCta.addEventListener('click', function () {
      const svc = insightCta.getAttribute('data-prefill-service');
      if (svc) contactServiceSelect.value = svc;
    });
  }

  /* 6. Testimonial Carousel & Video Spotlight Modal */
  const testimonials = DATA.testimonials || [];
  let currentIndex = 0;

  const photoEl = document.getElementById('testimonial-photo');
  const avatarEl = document.getElementById('testimonial-avatar');
  const nameEl = document.getElementById('testimonial-name');
  const roleEl = document.getElementById('testimonial-role');
  const durationEl = document.getElementById('testimonial-duration');
  const quoteEl = document.getElementById('testimonial-quote');
  const counterEl = document.getElementById('testimonial-counter');
  const contentEl = document.getElementById('testimonial-content');
  const cardEl = document.getElementById('testimonial-card');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const playBtn = document.getElementById('testimonial-play-btn');
  const dots = Array.from(document.querySelectorAll('[data-testimonial-dot]'));

  [photoEl, avatarEl].forEach(function (img) {
    if (!img || !DATA.fallbackAvatar) return;
    img.addEventListener('error', function () {
      if (img.src !== DATA.fallbackAvatar) img.src = DATA.fallbackAvatar;
    });
  });

  function updateDots(idx) {
    dots.forEach(function (dot, i) {
      const active = i === idx;
      dot.setAttribute('aria-selected', String(active));
      dot.classList.toggle('w-7', active);
      dot.classList.toggle('bg-light-primary', active);
      dot.classList.toggle('w-2.5', !active);
      dot.classList.toggle('bg-light-outline-variant', !active);
    });
  }

  function renderTestimonial(idx) {
    const item = testimonials[idx];
    if (!item) return;

    if (contentEl) contentEl.classList.add('is-switching');
    setTimeout(function () {
      if (photoEl) {
        photoEl.src = item.photo;
        photoEl.alt = item.name + ' video testimonial';
      }
      if (avatarEl) {
        avatarEl.src = item.photo;
        avatarEl.alt = item.name;
      }
      if (nameEl) nameEl.textContent = item.name;
      if (roleEl) roleEl.textContent = item.role;
      if (durationEl) durationEl.textContent = item.duration;
      if (quoteEl) quoteEl.textContent = item.quote;
      if (counterEl) counterEl.textContent = 'Story ' + (idx + 1) + ' of ' + testimonials.length;
      if (playBtn) playBtn.setAttribute('aria-label', 'Play ' + item.name + ' testimonial video');
      updateDots(idx);
      if (contentEl) contentEl.classList.remove('is-switching');
    }, 120);
  }

  function stepTestimonial(delta) {
    if (!testimonials.length) return;
    currentIndex = (currentIndex + delta + testimonials.length) % testimonials.length;
    renderTestimonial(currentIndex);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function () { stepTestimonial(-1); });
    nextBtn.addEventListener('click', function () { stepTestimonial(1); });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      const idx = Number(dot.getAttribute('data-testimonial-dot'));
      if (!Number.isNaN(idx)) {
        currentIndex = idx;
        renderTestimonial(currentIndex);
      }
    });
  });

  if (cardEl) {
    cardEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepTestimonial(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepTestimonial(1); }
    });

    let touchStartX = 0;
    cardEl.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    cardEl.addEventListener('touchend', function (e) {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) stepTestimonial(diff < 0 ? 1 : -1);
    }, { passive: true });
  }

  const videoModal = document.getElementById('video-modal');
  const videoModalClose = document.getElementById('video-modal-close');
  const videoToggleBtn = document.getElementById('video-playback-toggle');
  const videoToggleIcon = document.getElementById('video-playback-icon');
  const videoProgressBar = document.getElementById('video-progressbar');
  const videoProgressFill = document.getElementById('video-progress-fill');
  const videoTimeLabel = document.getElementById('video-time-label');
  let videoTimer = null;
  let videoPlaying = false;
  let videoProgress = 0;

  function stopVideoTimer() {
    if (videoTimer) {
      clearInterval(videoTimer);
      videoTimer = null;
    }
  }

  function updateVideoFrame() {
    if (videoProgressFill) videoProgressFill.style.width = videoProgress + '%';
    if (videoProgressBar) videoProgressBar.setAttribute('aria-valuenow', String(videoProgress));
    const secs = Math.round((videoProgress / 100) * 84);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    if (videoTimeLabel) videoTimeLabel.textContent = mm + ':' + ss;
  }

  function setVideoPlaying(playing) {
    videoPlaying = playing;
    if (videoToggleIcon) videoToggleIcon.textContent = playing ? 'pause' : 'play_arrow';
    if (videoToggleBtn) videoToggleBtn.setAttribute('aria-label', playing ? 'Pause playback' : 'Resume playback');
    stopVideoTimer();
    if (playing) {
      videoTimer = setInterval(function () {
        videoProgress = videoProgress >= 100 ? 0 : videoProgress + 2;
        updateVideoFrame();
      }, 180);
    }
  }

  function closeVideoModal() {
    if (!videoModal) return;
    setVideoPlaying(false);
    videoModal.classList.add('hidden');
    videoModal.classList.remove('flex');
    if (playBtn) playBtn.focus();
  }

  if (playBtn && videoModal) {
    playBtn.addEventListener('click', function () {
      const item = testimonials[currentIndex];
      if (!item) return;
      document.getElementById('video-modal-title').textContent = item.name + ' — ' + item.role;
      document.getElementById('video-modal-caption').textContent = '"' + item.quote + '"';
      const poster = document.getElementById('video-modal-poster');
      poster.src = photoEl ? photoEl.src : item.photo;
      poster.alt = item.name + ' testimonial preview';
      videoProgress = 0;
      updateVideoFrame();
      videoModal.classList.remove('hidden');
      videoModal.classList.add('flex');
      setVideoPlaying(true);
      videoModalClose.focus();
    });
  }

  if (videoToggleBtn) {
    videoToggleBtn.addEventListener('click', function () {
      setVideoPlaying(!videoPlaying);
    });
  }

  if (videoModalClose && videoModal) {
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', function (e) {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (serviceModal && !serviceModal.classList.contains('hidden')) closeServiceModal();
      if (videoModal && !videoModal.classList.contains('hidden')) closeVideoModal();
    }
  });

  /* 7. Cross-Browser Exclusive FAQ Accordion */
  const faqItems = Array.from(document.querySelectorAll('#faq-accordion details.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* 8. Accessible Contact Form Validation & Character Counter */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const formStatusText = document.getElementById('form-status-text');
  const messageInput = document.getElementById('contact-message');
  const messageCounter = document.getElementById('message-counter');
  const submitBtn = document.getElementById('contact-submit');
  const submitLabel = document.getElementById('contact-submit-label');

  if (messageInput && messageCounter) {
    messageInput.addEventListener('input', function () {
      messageCounter.textContent = messageInput.value.length + ' / 500';
    });
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;

    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('border-light-error', 'focus:border-light-error', 'focus:ring-light-error');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      input.classList.remove('border-light-error', 'focus:border-light-error', 'focus:ring-light-error');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  if (contactForm && formStatus && formStatusText) {
    ['contact-name', 'contact-phone', 'contact-email'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () {
          setFieldError(id, id.replace('contact-', 'error-'), '');
        });
      }
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      formStatus.classList.add('hidden');

      const nameVal = (document.getElementById('contact-name').value || '').trim();
      const phoneVal = (document.getElementById('contact-phone').value || '').trim();
      const emailVal = (document.getElementById('contact-email').value || '').trim();
      const serviceVal = contactServiceSelect ? contactServiceSelect.value : 'General Real Estate Strategy';

      let valid = true;
      if (nameVal.length < 2) {
        setFieldError('contact-name', 'error-name', 'Please enter your full name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError('contact-name', 'error-name', '');
      }

      const phoneDigits = phoneVal.replace(/[^\d]/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        setFieldError('contact-phone', 'error-phone', 'Please enter a valid phone number (7 to 15 digits).');
        valid = false;
      } else {
        setFieldError('contact-phone', 'error-phone', '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailVal)) {
        setFieldError('contact-email', 'error-email', 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError('contact-email', 'error-email', '');
      }

      if (!valid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (submitBtn && submitLabel) {
        submitBtn.disabled = true;
        submitLabel.textContent = 'Sending...';
      }

      setTimeout(function () {
        if (submitBtn && submitLabel) {
          submitBtn.disabled = false;
          submitLabel.textContent = 'Get started';
        }
        formStatusText.textContent =
          'Thank you, ' +
          nameVal +
          '! Your inquiry regarding "' +
          serviceVal +
          '" has been received. Our real estate marketing team will reach out shortly.';
        formStatus.classList.remove('hidden');
        contactForm.reset();
        if (messageCounter) messageCounter.textContent = '0 / 500';
      }, 300);
    });
  }
})();
