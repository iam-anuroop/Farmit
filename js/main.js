/* =========================================================
   FARMER CREATOR — SITE SCRIPT
   Vanilla JS, no dependencies, no build step.
   ========================================================= */
(function(){
  "use strict";

  var doc = document;

  /* ---------- Nav scroll state ---------- */
  var nav = doc.querySelector(".nav");
  function onScroll(){
    if (!nav) return;
    if (window.scrollY > 12) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");

    var toTop = doc.querySelector(".to-top");
    if (toTop){
      if (window.scrollY > 700) toTop.classList.add("is-visible");
      else toTop.classList.remove("is-visible");
    }
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  var toggle = doc.querySelector(".nav-toggle");
  var links = doc.querySelector(".nav-links");
  if (toggle && links){
    toggle.addEventListener("click", function(){
      toggle.classList.toggle("is-open");
      links.classList.toggle("is-open");
      doc.body.style.overflow = links.classList.contains("is-open") ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){
        toggle.classList.remove("is-open");
        links.classList.remove("is-open");
        doc.body.style.overflow = "";
      });
    });
  }

  /* ---------- Back to top ---------- */
  var toTopBtn = doc.querySelector(".to-top");
  if (toTopBtn){
    toTopBtn.addEventListener("click", function(){
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function(el, i){
      el.style.setProperty("--i", el.closest(".reveal-stagger") ? (i % 8) : 0);
      io.observe(el);
    });
  } else {
    revealEls.forEach(function(el){ el.classList.add("is-visible"); });
  }

  /* ---------- Animated counters ---------- */
  var counters = doc.querySelectorAll("[data-count-to]");
  if (counters.length && "IntersectionObserver" in window){
    var counted = new WeakSet();
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting && !counted.has(entry.target)){
          counted.add(entry.target);
          animateCount(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function(el){ cio.observe(el); });
  }
  function animateCount(el){
    var target = parseFloat(el.getAttribute("data-count-to"));
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1400;
    var start = null;
    function step(ts){
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var val = Math.round(target * eased);
      el.textContent = val.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- FAQ accordion ---------- */
  doc.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("is-open");
      item.closest(".faq-list").querySelectorAll(".faq-item").forEach(function(other){
        other.classList.remove("is-open");
        other.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen){
        item.classList.add("is-open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ---------- Testimonial / gallery track arrows ---------- */
  doc.querySelectorAll("[data-track]").forEach(function(wrap){
    var track = wrap.querySelector(".t-track, .g-track");
    var prev = wrap.querySelector("[data-prev]");
    var next = wrap.querySelector("[data-next]");
    if (!track) return;
    function scrollByCard(dir){
      var card = track.firstElementChild;
      var amount = card ? card.getBoundingClientRect().width + 24 : 320;
      track.scrollBy({ left: dir * amount, behavior: "smooth" });
    }
    if (prev) prev.addEventListener("click", function(){ scrollByCard(-1); });
    if (next) next.addEventListener("click", function(){ scrollByCard(1); });
  });

  /* ---------- Tabs (services / legal pages) ---------- */
  doc.querySelectorAll("[data-tabs]").forEach(function(tabGroup){
    var buttons = tabGroup.querySelectorAll("[data-tab-btn]");
    var panels = tabGroup.querySelectorAll("[data-tab-panel]");
    buttons.forEach(function(btn){
      btn.addEventListener("click", function(){
        var target = btn.getAttribute("data-tab-btn");
        buttons.forEach(function(b){ b.classList.remove("is-active"); });
        panels.forEach(function(p){ p.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var panel = tabGroup.querySelector('[data-tab-panel="' + target + '"]');
        if (panel) panel.classList.add("is-active");
      });
    });
  });

  /* ---------- Fake form submission (no backend wired up yet) ---------- */
  doc.querySelectorAll("form[data-fake-submit]").forEach(function(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var success = form.querySelector(".form-success");
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn){
        submitBtn.disabled = true;
        var original = submitBtn.textContent;
        submitBtn.textContent = "Sending…";
        setTimeout(function(){
          submitBtn.disabled = false;
          submitBtn.textContent = original;
          if (success) success.classList.add("is-visible");
          form.reset();
        }, 900);
      }
    });
  });

  /* ---------- Footer year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Hero grow-in animation retrigger (once on load) ---------- */
  var growSvg = doc.querySelector(".grow-tower");
  if (growSvg){
    window.requestAnimationFrame(function(){
      growSvg.classList.add("is-grown");
    });
  }
})();
