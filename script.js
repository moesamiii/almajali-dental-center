/* ═══════════════════════════════════════════════
   ALMAJALI DENTAL CENTER — script.js
═══════════════════════════════════════════════ */
"use strict";

/* ── 1. PAGE LOADER ── */
const loader = document.getElementById("pageLoader");
window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) loader.classList.add("hidden");
    document.body.style.overflow = "";
  }, 2200);
});
document.body.style.overflow = "hidden";

/* ── 2. CUSTOM CURSOR ── */
const cursor = document.getElementById("cursor");
const cursorTrail = document.getElementById("cursorTrail");
if (cursor && cursorTrail && window.matchMedia("(hover: hover)").matches) {
  let mouseX = 0,
    mouseY = 0,
    trailX = 0,
    trailY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    cursorTrail.style.transform = `translate(${trailX}px, ${trailY}px)`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
  document
    .querySelectorAll("a, button, .service-card, .faq-q")
    .forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorTrail.style.width = "52px";
        cursorTrail.style.height = "52px";
        cursorTrail.style.borderColor = "rgba(44,168,168,0.7)";
      });
      el.addEventListener("mouseleave", () => {
        cursorTrail.style.width = "32px";
        cursorTrail.style.height = "32px";
        cursorTrail.style.borderColor = "rgba(44,168,168,0.5)";
      });
    });
  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
    cursorTrail.style.opacity = "0";
  });
  document.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
    cursorTrail.style.opacity = "1";
  });
}

/* ── 3. NAVBAR ── */
const navbar = document.getElementById("navbar");
const navProgress = document.getElementById("navProgress");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

window.addEventListener(
  "scroll",
  () => {
    const scrolled = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", scrolled > 30);
    const backTop = document.getElementById("backTop");
    if (backTop) backTop.classList.toggle("visible", scrolled > 400);
    if (navProgress) {
      const docH = document.body.scrollHeight - window.innerHeight;
      navProgress.style.width = docH > 0 ? `${(scrolled / docH) * 100}%` : "0%";
    }
    const orb1 = document.querySelector(".orb-1");
    const orb2 = document.querySelector(".orb-2");
    if (orb1) orb1.style.transform = `translateY(${scrolled * 0.18}px)`;
    if (orb2) orb2.style.transform = `translateY(${-scrolled * 0.1}px)`;
  },
  { passive: true },
);

if (burger && navLinks) {
  burger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
    const spans = burger.querySelectorAll("span");
    if (isOpen) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
      document.body.style.overflow = "hidden";
    } else {
      spans.forEach((s) => {
        s.style.transform = "";
        s.style.opacity = "";
      });
      document.body.style.overflow = "";
    }
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.querySelectorAll("span").forEach((s) => {
        s.style.transform = "";
        s.style.opacity = "";
      });
      document.body.style.overflow = "";
    });
  });
  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.querySelectorAll("span").forEach((s) => {
        s.style.transform = "";
        s.style.opacity = "";
      });
      document.body.style.overflow = "";
    }
  });
}

/* ── 4. ACTIVE NAV ON SCROLL ── */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) =>
          a.classList.toggle(
            "active-link",
            a.getAttribute("href") === "#" + entry.target.id,
          ),
        );
      }
    });
  },
  { threshold: 0.35, rootMargin: "-64px 0px 0px 0px" },
);
sections.forEach((s) => sectionObserver.observe(s));

/* ── 5. SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add("visible"), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);
document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ── 6. ANIMATED COUNTERS ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".stat-n").forEach(animateCounter);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);
const heroStats = document.querySelector(".hero-stats");
if (heroStats) statsObserver.observe(heroStats);

/* ── 7. RESULTS SLIDER ──
   RTL direction:
   - rs-prev (السابق) = go to PREVIOUS slide (index - 1), sits on RIGHT, arrow points →
   - rs-next (التالي) = go to NEXT slide (index + 1), sits on LEFT, arrow points ←
   Swipe LEFT in RTL = go to NEXT slide
   Swipe RIGHT in RTL = go to PREVIOUS slide
── */
const slides = document.querySelectorAll(".result-slide");
const rsDots = document.getElementById("rsDots");
const rsPrev = document.getElementById("rsPrev");
const rsNext = document.getElementById("rsNext");
let currentSlide = 0;
let sliderTimer;

if (slides.length && rsDots) {
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "rs-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `الشريحة ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    rsDots.appendChild(dot);
  });

  function updateDots() {
    document
      .querySelectorAll(".rs-dot")
      .forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  function goToSlide(idx) {
    slides[currentSlide].classList.remove("active");
    currentSlide = (idx + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    updateDots();
    resetSliderTimer();
  }

  function resetSliderTimer() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 4000);
  }

  // prev = السابق = go backward (index - 1)
  if (rsPrev)
    rsPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  // next = التالي = go forward (index + 1)
  if (rsNext)
    rsNext.addEventListener("click", () => goToSlide(currentSlide + 1));

  // Touch swipe
  const sliderEl = document.getElementById("resultsSlider");
  if (sliderEl) {
    let touchStartX = 0;
    sliderEl.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    sliderEl.addEventListener(
      "touchend",
      (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
          // In RTL: swipe left (diff > 0) = go to next; swipe right (diff < 0) = go to prev
          goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        }
      },
      { passive: true },
    );
  }

  // Keyboard: in RTL, ArrowLeft = next slide; ArrowRight = previous slide
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goToSlide(currentSlide + 1);
    if (e.key === "ArrowRight") goToSlide(currentSlide - 1);
  });

  resetSliderTimer();
}

/* ── 8. TESTIMONIALS CAROUSEL ── */
const testiTrack = document.getElementById("testiTrack");
const testiDotsContainer = document.getElementById("testiDots");
const testiCards = testiTrack ? testiTrack.querySelectorAll(".testi-card") : [];
if (testiCards.length && testiDotsContainer) {
  testiCards.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "testi-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => {
      const cardW = testiCards[0].offsetWidth + 24;
      testiTrack.scrollTo({ left: i * cardW, behavior: "smooth" });
    });
    testiDotsContainer.appendChild(dot);
  });
  const dots = testiDotsContainer.querySelectorAll(".testi-dot");
  testiTrack.addEventListener(
    "scroll",
    () => {
      const idx = Math.round(
        testiTrack.scrollLeft / (testiCards[0].offsetWidth + 24),
      );
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    },
    { passive: true },
  );
  let testiIdx = 0;
  const testiAuto = setInterval(() => {
    testiIdx = (testiIdx + 1) % testiCards.length;
    testiTrack.scrollTo({
      left: testiIdx * (testiCards[0].offsetWidth + 24),
      behavior: "smooth",
    });
  }, 4800);
  testiTrack.addEventListener("mouseenter", () => clearInterval(testiAuto));
  testiTrack.addEventListener("touchstart", () => clearInterval(testiAuto), {
    passive: true,
  });
}

/* ── 9. FAQ ACCORDION ── */
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".faq-q").forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      const a = b.nextElementSibling;
      if (a) a.classList.remove("open");
    });
    if (!isExpanded) {
      btn.setAttribute("aria-expanded", "true");
      const answer = btn.nextElementSibling;
      if (answer) answer.classList.add("open");
    }
  });
});

/* ── 10. CONTACT FORM ── */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const required = form.querySelectorAll("[required]");
    let valid = true;
    required.forEach((field) => {
      field.classList.remove("error");
      if (!field.value.trim()) {
        valid = false;
        field.classList.add("error");
        field.addEventListener("input", () => field.classList.remove("error"), {
          once: true,
        });
      }
    });
    if (!valid) {
      const firstError = form.querySelector(".error");
      if (firstError) firstError.focus();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    const btnText = btn.querySelector(".btn-text");
    btnText.textContent = "جارٍ الإرسال...";
    btn.disabled = true;
    setTimeout(() => {
      form.closest(".contact-form-wrap").innerHTML = `
        <div class="form-success">
          <div class="success-ico">✅</div>
          <h4>تم إرسال طلبك بنجاح!</h4>
          <p>سيتواصل معك فريقنا خلال 24 ساعة لتأكيد الموعد.<br/>نشكرك على ثقتك بمركز المجالي.</p>
        </div>`;
    }, 1400);
  });
}

/* ── 11. BACK TO TOP ── */
const backTop = document.getElementById("backTop");
if (backTop)
  backTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

/* ── 12. SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

/* ── 13. IMAGE LAZY LOAD ── */
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.removeAttribute("loading");
          imageObserver.unobserve(img);
        }
      });
    },
    { rootMargin: "200px" },
  );
  document
    .querySelectorAll('img[loading="lazy"]')
    .forEach((img) => imageObserver.observe(img));
}

/* ── 14. SERVICE CARD STAGGER ── */
const isMobile = () => window.innerWidth <= 768;
const serviceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (isMobile()) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
        } else {
          const delay = parseInt(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, delay);
        }
        serviceObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".service-card").forEach((card) => {
  if (!isMobile()) {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  }
  serviceObserver.observe(card);
});

/* ── 15. HERO IMAGE PARALLAX ── */
const heroImgMain = document.querySelector(".hero-img-main img");
if (heroImgMain && window.matchMedia("(min-width: 1100px)").matches) {
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight)
        heroImgMain.style.transform = `translateY(${scrolled * 0.06}px)`;
    },
    { passive: true },
  );
}

/* ── 16. MARQUEE TOUCH ── */
const marqueeTrack = document.querySelector(".marquee-track");
if (marqueeTrack) {
  marqueeTrack.addEventListener(
    "touchstart",
    () => {
      marqueeTrack.style.animationPlayState = "paused";
    },
    { passive: true },
  );
  marqueeTrack.addEventListener(
    "touchend",
    () => {
      marqueeTrack.style.animationPlayState = "running";
    },
    { passive: true },
  );
}

/* ── 17. HERO VISUAL TILT ── */
const heroVisual = document.querySelector(".hero-visual");
if (heroVisual && window.matchMedia("(hover: hover)").matches) {
  heroVisual.addEventListener("mousemove", (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const imgMain = heroVisual.querySelector(".hero-img-main");
    if (imgMain)
      imgMain.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
  heroVisual.addEventListener("mouseleave", () => {
    const imgMain = heroVisual.querySelector(".hero-img-main");
    if (imgMain) imgMain.style.transform = "";
  });
}

/* ── 18. ZOOM COUNTER ── */
const zbrNumber = document.querySelector(".zbr-number");
if (zbrNumber) {
  const zbrObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          let count = 0;
          const interval = setInterval(() => {
            count++;
            entry.target.textContent = count;
            if (count >= 8) clearInterval(interval);
          }, 100);
          zbrObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  zbrObserver.observe(zbrNumber);
}

/* ── 19. RIPPLE ON BUTTONS ── */
document.querySelectorAll(".btn-primary").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;background:rgba(255,255,255,0.2);border-radius:50%;transform:scale(0);animation:rippleAnim 0.6s ease;pointer-events:none;`;
    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});
const styleEl = document.createElement("style");
styleEl.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(styleEl);

/* ── 20. SERVICES SLIDER DOTS (mobile) ── */
function initServicesDots() {
  if (!isMobile()) return;
  const grid = document.querySelector(".services-grid");
  const cards = grid ? grid.querySelectorAll(".service-card") : [];
  if (!grid || cards.length < 2) return;

  const existingDots = document.querySelector(".services-dots");
  if (existingDots) existingDots.remove();

  const dotsWrap = document.createElement("div");
  dotsWrap.className = "services-dots";
  dotsWrap.style.cssText =
    "display:flex;justify-content:center;gap:8px;margin-top:16px;padding:0 5%;";

  const dotEls = [];
  cards.forEach((card, i) => {
    const dot = document.createElement("button");
    dot.style.cssText = `width:${i === 0 ? "24px" : "8px"};height:8px;border-radius:${i === 0 ? "4px" : "50%"};background:${i === 0 ? "var(--teal)" : "rgba(44,168,168,0.25)"};border:none;cursor:pointer;transition:all 0.3s ease;padding:0;`;
    dot.setAttribute("aria-label", `الخدمة ${i + 1}`);
    dot.addEventListener("click", () => {
      const cardWidth = card.offsetWidth + 16;
      grid.scrollTo({ left: i * cardWidth, behavior: "smooth" });
    });
    dotEls.push(dot);
    dotsWrap.appendChild(dot);
  });

  const servicesSection = grid.closest(".services");
  if (servicesSection) servicesSection.appendChild(dotsWrap);

  grid.addEventListener(
    "scroll",
    () => {
      const cardWidth = cards[0].offsetWidth + 16;
      const activeIdx = Math.round(grid.scrollLeft / cardWidth);
      dotEls.forEach((dot, i) => {
        const isActive = i === activeIdx;
        dot.style.width = isActive ? "24px" : "8px";
        dot.style.borderRadius = isActive ? "4px" : "50%";
        dot.style.background = isActive
          ? "var(--teal)"
          : "rgba(44,168,168,0.25)";
      });
    },
    { passive: true },
  );
}

window.addEventListener("load", () => {
  setTimeout(initServicesDots, 2400);
});

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    initServicesDots();
    document.querySelectorAll(".service-card").forEach((card) => {
      if (!isMobile()) {
        card.style.opacity = "0";
        card.style.transform = "translateY(24px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      } else {
        card.style.opacity = "1";
        card.style.transform = "none";
        card.style.transition = "";
      }
    });
  }, 200);
});

/* ── 21. REDUCED MOTION ── */
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".animate-in, .reveal").forEach((el) => {
    el.style.animation = "none";
    el.style.transition = "none";
    el.style.opacity = "1";
    el.style.transform = "none";
  });
  if (loader) {
    loader.style.transition = "none";
    setTimeout(() => loader.classList.add("hidden"), 300);
  }
}

console.log("✦ Almajali Dental Center — Loaded 🦷");
