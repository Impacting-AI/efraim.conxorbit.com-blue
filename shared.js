/**
 * shared.js — L. Efraim Ltd. Common Scripts
 *
 * Provides: sticky header, scroll-reveal, stagger-reveal, count-up,
 *           magnetic buttons, mobile menu, back-to-top with progress ring.
 *
 * Page-specific scripts (hero slider, project filter, etc.) remain
 * inline in each HTML file.
 */

(function () {
  "use strict";

  /* ──────────────────────────────────────────────
     STICKY HEADER
  ────────────────────────────────────────────── */
  const header = document.getElementById("siteHeader");
  if (header) {
    /* Index header: transparent → solid blue on scroll */
    if (!header.classList.contains("bg-black") && !header.classList.contains("bg-black/95")) {
      const onScroll = () => {
        if (window.scrollY > 20) {
          header.classList.add("bg-[#031F35]");
          header.classList.remove("bg-transparent", "py-8", "md:py-10");
          header.classList.add("py-4");
        } else {
          header.classList.remove("bg-[#031F35]", "py-4");
          header.classList.add("bg-transparent", "py-8", "md:py-10");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  /* ──────────────────────────────────────────────
     SCROLL REVEAL  (fade-up / wipe / scale)
  ────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ──────────────────────────────────────────────
     STAGGER REVEAL  (parent auto-delays children)
  ────────────────────────────────────────────── */
  const staggerEls = document.querySelectorAll("[data-reveal-stagger]");
  if (staggerEls.length) {
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io2.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    staggerEls.forEach((el) => io2.observe(el));
  }

  /* ──────────────────────────────────────────────
     COUNT-UP  ([data-count-to="…"])
  ────────────────────────────────────────────── */
  const countEls = document.querySelectorAll("[data-count-to]");
  if (countEls.length) {
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const runCount = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const dec    = (el.dataset.countDec || "0") | 0;
      const dur    = parseInt(el.dataset.countDur || "1800", 10);
      const start  = performance.now();

      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const v = target * easeOut(t);
        el.textContent = v.toFixed(dec);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(dec);
      };
      requestAnimationFrame(tick);
    };

    const io3 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCount(e.target);
            io3.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    countEls.forEach((el) => io3.observe(el));
  }

  /* ──────────────────────────────────────────────
     MAGNETIC BUTTONS
  ────────────────────────────────────────────── */
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width  / 2;
      const y = e.clientY - r.top  - r.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  /* ──────────────────────────────────────────────
     MOBILE MENU
  ────────────────────────────────────────────── */
  const menuBtn  = document.getElementById("menuBtn") || document.getElementById("menuToggle");
  const closeBtn = document.getElementById("closeMenu");
  const menu     = document.getElementById("mobileMenu");
  const menuIcon = document.getElementById("menuIcon");

  if (menuBtn && menu) {
    const openMenu = () => {
      menu.classList.add("is-open");
      menuBtn.setAttribute("aria-expanded", "true");
      if (menuIcon) menuIcon.textContent = "close";
      document.body.style.overflow = "hidden";
    };
    const closeMenu = () => {
      menu.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      if (menuIcon) menuIcon.textContent = "menu";
      document.body.style.overflow = "";
    };

    menuBtn.addEventListener("click", () => {
      menu.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);

    // Close on ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });

    // Close on nav link click
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", closeMenu)
    );
  }

  /* ──────────────────────────────────────────────
     BACK-TO-TOP + SCROLL PROGRESS RING
  ────────────────────────────────────────────── */
  const btt     = document.getElementById("backToTop");
  const ring    = btt ? btt.querySelector(".ring-progress") : null;
  const CIRC    = 110;   // 2π × r ≈ 2π × 17.5 ≈ 110
  const THRESH  = 300;

  if (btt) {
    const updateBtt = () => {
      const scrolled = window.scrollY;
      const max      = document.documentElement.scrollHeight - window.innerHeight;
      const pct      = max > 0 ? scrolled / max : 0;

      if (scrolled > THRESH) btt.classList.add("is-visible");
      else                   btt.classList.remove("is-visible");

      if (ring) ring.style.strokeDashoffset = CIRC * (1 - pct);
    };
    window.addEventListener("scroll", updateBtt, { passive: true });
    btt.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
    updateBtt();
  }

  /* ──────────────────────────────────────────────
     SVG EDGE-PATH ANIMATION (parametric page)
  ────────────────────────────────────────────── */
  const edgePath = document.querySelector(".edge-path");
  if (edgePath) {
    const io4 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            edgePath.classList.add("is-drawn");
            io4.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    io4.observe(edgePath);
  }

})();

/* ============================================================
   Video embed — click-to-activate lazy YouTube iframes
   Usage: <div class="video-embed" data-video-id="YOUTUBE_ID">
   On click, replaces placeholder with responsive iframe.
   Does nothing if data-video-id contains '[CLIENT'.
============================================================ */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.video-embed[data-video-id]').forEach(function (wrap) {
      var vid = wrap.getAttribute('data-video-id');
      if (!vid || vid.indexOf('[') === 0) return; // placeholder, skip
      wrap.style.cursor = 'pointer';
      wrap.setAttribute('role', 'button');
      wrap.setAttribute('tabindex', '0');
      function activate() {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.loading = 'lazy';
        iframe.title = wrap.getAttribute('aria-label') || 'Video';
        var placeholder = wrap.querySelector('.video-embed-placeholder');
        if (placeholder) placeholder.remove();
        wrap.appendChild(iframe);
        wrap.removeEventListener('click', activate);
        wrap.removeEventListener('keydown', onKey);
      }
      function onKey(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } }
      wrap.addEventListener('click', activate);
      wrap.addEventListener('keydown', onKey);
    });
  });
})();
