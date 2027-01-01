/* Salim Sulaiman Liman — site behaviour. Progressive enhancement only:
   every page is fully readable and navigable without this file. */
(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  var DATA = window.PORTFOLIO_DATA || {};
  var ROOT = doc.getAttribute("data-root") || "/";
  /* Paths in data.js are relative to the site root: make them work at any page depth and from disk */
  var asset = function (src) {
    if (!src || /^(https?:|data:|\/\/)/.test(src)) return src;
    return ROOT + src.replace(/^\//, "");
  };

  /* Opened straight from disk (file://)? Folder links need an explicit index.html */
  if (location.protocol === "file:") {
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var h = a.getAttribute("href");
      if (/^(https?:|mailto:|tel:|#)/.test(h)) return;
      var parts = h.split("#");
      if (/\/$/.test(parts[0])) a.setAttribute("href", parts[0] + "index.html" + (parts[1] ? "#" + parts[1] : ""));
    });
  }
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var ICONS = window.ICONS || {};
  function icon(name) {
    var d = ICONS[name];
    if (!d) return "";
    return d.b
      ? '<svg class="ic ic--brand" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" style="--brand:' + d.c + '">' + d.s + "</svg>"
      : '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + d.s + "</svg>";
  }

  /* ---------- Mobile navigation: side panel, staggered items, scroll lock, focus trap ---------- */
  var toggle = $(".nav-toggle");
  var nav = $("#primary-nav");
  var scrim = $(".nav-scrim");
  var mq = window.matchMedia("(max-width: 52rem)");
  if (toggle && nav) {
    var lockedY = 0, unmountTimer = null;
    var isOpen = function () { return toggle.getAttribute("aria-expanded") === "true"; };
    $$("li", nav).forEach(function (li, i) { li.style.setProperty("--i", i); });
    var focusables = function () {
      return $$("a[href], button:not([disabled])", nav).filter(function (el) { return el.offsetParent !== null; });
    };
    var setOpen = function (open, returnFocus) {
      if (open === isOpen()) return;
      toggle.setAttribute("aria-expanded", String(open));
      clearTimeout(unmountTimer);
      if (open) {
        nav.classList.add("is-mounted");
        void nav.offsetWidth;            // let the closed state paint first, so the slide-in animates
        nav.classList.add("is-open");
      } else {
        nav.classList.remove("is-open");
        unmountTimer = setTimeout(function () { nav.classList.remove("is-mounted"); }, reduceMotion ? 0 : 600);
      }
      doc.classList.toggle("nav-open", open);
      if (open) {
        lockedY = window.scrollY;
        document.body.style.top = -lockedY + "px";
        document.body.classList.add("scroll-locked");
        $$("main, footer, .skip-link").forEach(function (el) { el.setAttribute("inert", ""); });
        setTimeout(function () { var f = focusables(); if (f[0]) f[0].focus(); }, reduceMotion ? 0 : 120);
      } else {
        document.body.classList.remove("scroll-locked");
        document.body.style.top = "";
        window.scrollTo(0, lockedY);
        $$("[inert]").forEach(function (el) { el.removeAttribute("inert"); });
        if (returnFocus !== false) toggle.focus();
      }
    };
    toggle.addEventListener("click", function () { setOpen(!isOpen()); });
    var closeBtn = $(".nav-close", nav);
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { if (isOpen()) setOpen(false, false); }); });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
      if (e.key === "Tab") {
        var f = focusables(); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var onBp = function () { if (!mq.matches && isOpen()) setOpen(false, false); };
    if (mq.addEventListener) mq.addEventListener("change", onBp); else mq.addListener(onBp);
  }

  /* ---------- Smart header: hide on scroll down, reveal on scroll up ---------- */
  var masthead = $(".masthead");
  if (masthead) {
    var lastY = window.scrollY, headTick = false;
    var updateHeader = function () {
      headTick = false;
      if (doc.classList.contains("nav-open") || document.body.classList.contains("scroll-locked")) return;
      var y = window.scrollY, h = masthead.offsetHeight;
      if (y <= h) {
        masthead.classList.remove("is-away", "is-pinned");
      } else if (y > lastY + 6) {
        if (!masthead.contains(document.activeElement)) masthead.classList.add("is-away");
      } else if (y < lastY - 6) {
        masthead.classList.remove("is-away");
        masthead.classList.add("is-pinned");
      }
      lastY = y;
    };
    window.addEventListener("scroll", function () {
      if (!headTick) { headTick = true; requestAnimationFrame(updateHeader); }
    }, { passive: true });
    masthead.addEventListener("focusin", function () { masthead.classList.remove("is-away"); });
  }

  /* ---------- Portrait: hide gracefully if the file is missing ---------- */
  $$(".byline__photo").forEach(function (img) {
    var hide = function () { img.hidden = true; img.parentNode.classList.add("no-photo"); };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  /* ---------- Live numbers ---------- */
  var projectsAll = DATA.projects || [];
  var academic = DATA.academic || {};
  var years = new Date().getFullYear() - (DATA.developerStartYear || 2020);
  var values = {
    years: years,
    projects: projectsAll.length,
    teaching: academic.teachingHours || 0,
    year: new Date().getFullYear()
  };

  $$("[data-live]").forEach(function (el) {
    var key = el.getAttribute("data-live");
    if (!(key in values)) return;
    var target = values[key];
    if (el.hasAttribute("data-count-up") && !reduceMotion && target > 0) {
      countUp(el, target);
    } else {
      el.textContent = target;
    }
  });
  $$("[data-plural]").forEach(function (el) {
    var n = values[el.getAttribute("data-plural")];
    var forms = (el.getAttribute("data-forms") || "|s").split("|");
    el.textContent = n === 1 ? forms[0] : forms[1];
  });

  function countUp(el, target) {
    var start = null, duration = 1400;
    el.textContent = "0";
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      requestAnimationFrame(function step(ts) {
        if (!start) start = ts;
        var t = Math.min(1, (ts - start) / duration);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(step);
      });
    });
    io.observe(el);
  }

  var newTab = '<span class="visually-hidden"> (opens in a new tab)</span>';
  var isExternal = function (url) { return /^https?:/.test(url || ""); };
  var visible = function (list) {
    return (list || []).filter(function (x) { return DATA.showPlaceholders || !x.placeholder; });
  };

  /* ---------- Projects ---------- */
  var list = $("#project-list");
  if (list && projectsAll.length) {
    list.innerHTML = projectsAll.map(function (p, i) {
      var no = String(i + 1).padStart(2, "0");
      var ext = isExternal(p.url);
      var label = p.linkLabel || "View live project";
      var tags = (p.tags || []).length
        ? '<ul class="chips" aria-label="Built with">' + p.tags.map(function (t) { return "<li>" + icon(t) + esc(t) + "</li>"; }).join("") + "</ul>"
        : "";
      return '<li class="project" data-category="' + esc((p.categories || []).join(" ")) + '" data-spotlight>' +
        (p.image ? '<figure class="project__fig"><div class="project__frame"><img src="' + esc(asset(p.image)) + '" alt="Screenshot of ' + esc(p.title) + '" loading="lazy" decoding="async" data-depth="0.08"></div>' +
          '<figcaption><b>Fig. ' + no + "</b> " + esc((p.meta || []).slice(0, 2).join(" · ")) + "</figcaption></figure>" : "") +
        '<div class="project__text">' +
          '<p class="project__no" aria-hidden="true">No. ' + no + "</p>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="project__meta">' + esc((p.meta || []).join(" · ")) + "</p>" +
          "<p>" + esc(p.description) + "</p>" + tags +
          (p.url ? '<a class="project__link" href="' + esc(p.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(label) +
            '<span class="visually-hidden">: ' + esc(p.title) + "</span>" + (ext ? newTab : "") + ' <span class="arrow" aria-hidden="true">' + icon("ne") + "</span></a>" :
            p.pendingLabel ? '<p class="project__pending">' + esc(p.pendingLabel) + "</p>" : "") +
        "</div></li>";
    }).join("");
  }
  var buttons = $$(".filters button");
  var status = $("#result-count");
  if (list && buttons.length) {
    var total = projectsAll.length;
    var announce = function (n, label) {
      if (status) status.textContent = "Showing " + n + " of " + total + (total === 1 ? " project" : " projects") + (label ? " in " + label : "") + ".";
    };
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        var shown = 0;
        $$(".project", list).forEach(function (item) {
          var cats = (item.getAttribute("data-category") || "").split(" ");
          var match = f === "all" || cats.indexOf(f) !== -1;
          item.hidden = !match;
          if (match) shown++;
        });
        announce(shown, f === "all" ? "" : btn.textContent.trim());
        if (window.__refreshMotion) window.__refreshMotion();
      });
    });
    announce(total, "");
  }

  /* ---------- Tech map ---------- */
  var techMap = $("#tech-map");
  if (techMap && DATA.coreTech) {
    techMap.innerHTML = Object.keys(DATA.coreTech).map(function (group, i) {
      return '<div class="tool-row"><dt><span class="tool-row__no" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" + icon(group) + esc(group) + "</dt>" +
        '<dd><ul class="chips chips--logos">' + DATA.coreTech[group].map(function (t) { return "<li>" + icon(t) + esc(t) + "</li>"; }).join("") + "</ul></dd></div>";
    }).join("");
  }

  /* ---------- Courses, research ---------- */
  var courseList = $("#course-list");
  var courses = academic.courses || [];
  if (courseList && courses.length) {
    courseList.innerHTML = courses.map(function (c) {
      return '<details class="entry">' +
        '<summary><span class="entry__code">' + esc(String(c.code).trim()) + "</span>" +
        '<span><span class="entry__title">' + esc(c.title) + '</span><span class="entry__sub">' + esc(c.semester) + " · " + esc(c.hours) + " hours</span></span>" +
        '<span class="entry__toggle">Course details</span></summary>' +
        '<div class="entry__body"><p>' + esc(c.summary) + "</p></div></details>";
    }).join("");
  }
  var courseCount = $("#course-count");
  if (courseCount) {
    var real = courses.filter(function (c) { return !c.placeholder; }).length;
    courseCount.innerHTML = real ? real + " course" + (real === 1 ? "" : "s") : '<span class="quip">Ready for your courses</span>';
  }
  var research = academic.research || {};
  var setText = function (sel, txt) { var el = $(sel); if (el && txt) el.textContent = txt; };
  setText("#teaching-note", academic.teachingNote);
  setText("#research-degree", research.degree);
  setText("#research-university", research.university);
  setText("#research-focus", research.focus);
  setText("#research-topic", research.topic);
  var pubs = $("#publication-list");
  if (pubs && (research.outputs || []).length) {
    pubs.innerHTML = research.outputs.map(function (o) {
      return '<li><span class="ref__type">' + esc(o.type) + '</span><cite>' + esc(o.title) + "</cite></li>";
    }).join("");
  }

  /* ---------- Writing shelf ---------- */
  var shelf = $("#writing-shelf");
  var writing = visible(DATA.writing);
  if (shelf && writing.length) {
    shelf.hidden = false;
    shelf.innerHTML = writing.map(function (w, i) {
      var inner = '<span class="no">No. ' + String(i + 1).padStart(2, "0") + " · " + esc(w.kind || "Writing") + "</span><h3>" + esc(w.title) + "</h3>" + (w.excerpt ? "<p>" + esc(w.excerpt) + "</p>" : "");
      return "<li>" + (w.url ? '<a href="' + esc(w.url) + '" target="_blank" rel="noopener">' + inner + newTab + "</a>" : '<div class="shelf__item">' + inner + "</div>") + "</li>";
    }).join("");
  }

  /* ---------- Grids: Instagram posts + photography frames ---------- */
  var ig = DATA.instagram || {};
  var igPosts = (ig.posts || []).slice();
  var photos = visible(DATA.photography);
  var igGrid = $("#ig-grid");
  var gallery = $("#gallery");

  function renderIg(posts) {
    if (!igGrid) return;
    igGrid.innerHTML = posts.map(function (p, i) {
      return '<li><button type="button" class="ig-card" data-set="ig" data-index="' + i + '" aria-label="Open Instagram post ' + (i + 1) + " of " + posts.length + ": " + esc(p.title || "post") + '">' +
        '<img src="' + esc(asset(p.src)) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="ig-card__meta" aria-hidden="true">' + esc(p.caption || "Post") + (p.title ? " · " + esc(p.title) : "") + "</span></button></li>";
    }).join("");
    igGrid.hidden = !posts.length;
  }
  renderIg(igPosts);

  if (gallery && photos.length) {
    gallery.innerHTML = photos.map(function (ph, i) {
      var id = "frame-cap-" + i;
      return '<li class="frame"><button type="button" data-set="photos" data-index="' + i + '" aria-label="Open ' + esc(ph.title || "photo " + (i + 1)) + ' in the viewer" aria-describedby="' + id + '">' +
        '<img src="' + esc(asset(ph.src)) + '" alt="" loading="lazy" decoding="async" width="400" height="500"></button>' +
        '<p class="frame__cap" id="' + id + '"><b>' + esc(ph.title || "Frame " + String(i + 1).padStart(2, "0")) + "</b> " + esc(ph.caption || "") + "</p></li>";
    }).join("");
  }
  var emptyNote = $("#gallery-empty");
  if (emptyNote) emptyNote.hidden = !!photos.length;

  /* Optional live Instagram feed (Netlify function): off unless useLiveFeed is true */
  if (igGrid && ig.useLiveFeed && /^https?:$/.test(location.protocol) && window.fetch) {
    fetch("/api/instagram", { headers: { Accept: "application/json" } })
      .then(function (r) { return r.ok ? r.json() : { posts: [] }; })
      .then(function (data) {
        var live = ((data && data.posts) || []).slice(0, 4).map(function (p) {
          var cap = (p.caption || "").replace(/\s+/g, " ").trim();
          return { src: p.image, title: cap.slice(0, 40) + (cap.length > 40 ? "…" : ""), caption: p.type === "VIDEO" ? "Video" : "Post", alt: cap || "Instagram post", permalink: p.permalink };
        });
        if (live.length) { igPosts = live; renderIg(igPosts); }
      })
      .catch(function () { /* keep the curated posts */ });
  }

  /* ---------- Viewer: Lightroom-style, looping, swipe / click / keys, filmstrip ---------- */
  var viewer = $("#viewer");
  if (viewer && typeof viewer.showModal === "function") {
    var stage = $(".viewer__stage", viewer);
    var track = $(".viewer__track", viewer);
    var titleEl = $(".viewer__title", viewer);
    var countEl = $(".viewer__count", viewer);
    var capEl = $(".viewer__cap", viewer);
    var strip = $(".viewer__strip", viewer);
    var setItems = [], cur = 0, opener = null, busy = false;

    var items = function (set) {
      return set === "ig"
        ? igPosts.map(function (p) { return { src: asset(p.src), alt: p.alt || p.title || "Instagram post", title: p.title || "Instagram", cap: p.caption || "" }; })
        : photos.map(function (p, i) { return { src: asset(p.src), alt: p.alt || "", title: p.title || "Frame " + String(i + 1).padStart(2, "0"), cap: p.caption || "" }; });
    };
    var makeImg = function (it) {
      var im = document.createElement("img");
      im.src = it.src; im.alt = it.alt; im.decoding = "async"; im.draggable = false;
      return im;
    };
    var paintMeta = function () {
      var it = setItems[cur];
      titleEl.textContent = it.title;
      countEl.textContent = String(cur + 1).padStart(2, "0") + " / " + String(setItems.length).padStart(2, "0");
      capEl.textContent = it.cap;
      $$("button", strip).forEach(function (b, i) {
        if (i === cur) {
          b.setAttribute("aria-current", "true");
          b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
        } else b.removeAttribute("aria-current");
      });
    };
    var go = function (i, dir) {
      if (busy || !setItems.length) return;
      var next = (i + setItems.length) % setItems.length;   // loops both ways
      if (next === cur && track.firstChild) return;
      var oldImg = track.firstChild, newImg = makeImg(setItems[next]);
      cur = next;
      paintMeta();
      if (!oldImg || reduceMotion || !newImg.animate) {
        track.textContent = "";
        track.appendChild(newImg);
        return;
      }
      busy = true;
      track.appendChild(newImg);
      var dist = dir >= 0 ? 1 : -1;
      var opts = { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" };
      oldImg.animate([{ transform: oldImg.style.transform || "translateX(0)", opacity: 1 }, { transform: "translateX(" + (-dist * 35) + "%) scale(.96)", opacity: 0 }], opts);
      var anim = newImg.animate([{ transform: "translateX(" + (dist * 35) + "%) scale(.96)", opacity: 0 }, { transform: "translateX(0) scale(1)", opacity: 1 }], opts);
      anim.onfinish = function () {
        if (oldImg.parentNode) oldImg.parentNode.removeChild(oldImg);
        newImg.style.transform = "";
        busy = false;
      };
    };
    var open = function (set, index, btn) {
      setItems = items(set);
      if (!setItems.length) return;
      opener = btn;
      viewer.setAttribute("data-set", set);
      viewer.setAttribute("aria-label", set === "ig" ? "Instagram post viewer" : "Photo viewer");
      strip.innerHTML = setItems.map(function (it, i) {
        return '<li><button type="button" data-go="' + i + '" aria-label="Show ' + esc(it.title) + " (" + (i + 1) + " of " + setItems.length + ')"><img src="' + esc(it.src) + '" alt="" loading="lazy"></button></li>';
      }).join("");
      var link = $(".viewer__link", viewer);
      if (link) { link.hidden = set !== "ig"; if (ig.profile) link.href = ig.profile; }
      track.textContent = "";
      cur = -1; busy = false;
      viewer.showModal();
      doc.classList.add("viewer-open");
      go(index, 1);
    };
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("button[data-set][data-index]");
      if (btn) open(btn.getAttribute("data-set"), +btn.getAttribute("data-index"), btn);
    });
    $("[data-v=prev]", viewer).addEventListener("click", function () { go(cur - 1, -1); });
    $("[data-v=next]", viewer).addEventListener("click", function () { go(cur + 1, 1); });
    $("[data-v=close]", viewer).addEventListener("click", function () { viewer.close(); });
    strip.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-go]");
      if (b) { var t = +b.getAttribute("data-go"); go(t, t >= cur ? 1 : -1); }
    });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1, -1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1, 1); }
      if (e.key === "Home") { e.preventDefault(); go(0, -1); }
      if (e.key === "End") { e.preventDefault(); go(setItems.length - 1, 1); }
    });
    viewer.addEventListener("close", function () {
      doc.classList.remove("viewer-open");
      if (opener) opener.focus();
    });

    /* Drag / swipe: the image follows your finger, then slides on or snaps back */
    var x0 = null, dx = 0, pid = null;
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button") || busy) return;
      x0 = e.clientX; dx = 0; pid = e.pointerId;
      stage.setPointerCapture(pid);
    });
    stage.addEventListener("pointermove", function (e) {
      if (x0 === null || e.pointerId !== pid) return;
      dx = e.clientX - x0;
      var im = track.firstChild;
      if (im && !reduceMotion) im.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 60) + "deg)";
    });
    var endDrag = function () {
      if (x0 === null) return;
      var im = track.firstChild;
      x0 = null;
      if (Math.abs(dx) > 60) { go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }
      else if (im) {
        if (!reduceMotion && im.animate && im.style.transform) im.animate([{ transform: im.style.transform }, { transform: "translateX(0)" }], { duration: 250, easing: "ease-out" });
        im.style.transform = "";
      }
      dx = 0;
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
  }

  /* ==========================================================================
     MOTION — only when the visitor has not asked for reduced motion.
     ========================================================================== */
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduceMotion) {
    doc.classList.add("motion");

    /* Headline word rise: the real text stays for assistive tech,
       an aria-hidden copy does the animating. */
    $$("[data-split]").forEach(function (h) {
      var real = document.createElement("span");
      real.className = "visually-hidden";
      real.innerHTML = h.innerHTML;
      var anim = document.createElement("span");
      anim.setAttribute("aria-hidden", "true");
      var i = 0;
      var wrapWords = function (node, target) {
        node.childNodes.forEach(function (child) {
          if (child.nodeType === 3) {
            child.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { target.appendChild(document.createTextNode(" ")); return; }
              var w = document.createElement("span"); w.className = "split-word";
              var inner = document.createElement("span"); inner.style.setProperty("--i", i++);
              inner.textContent = part; w.appendChild(inner); target.appendChild(w);
            });
          } else if (child.nodeType === 1) {
            var clone = child.cloneNode(false);
            target.appendChild(clone);
            wrapWords(child, clone);
          }
        });
      };
      wrapWords(h, anim);
      h.innerHTML = "";
      h.appendChild(real);
      h.appendChild(anim);
      requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.add("is-split"); }); });
    });

    /* Rules that draw, lists that stagger, margins that slide */
    $$(".timeline, .tracks, .entries, .contact-list, .project-list, .stack-grid, .shelf").forEach(function (el) {
      el.classList.add("draw-rule");
    });
    $$(".stats, .timeline, .stack-grid, .contact-list, .entries, .tracks, .shelf, .keywords ul").forEach(function (el) {
      el.setAttribute("data-stagger", "");
      Array.prototype.forEach.call(el.children, function (c, i) { c.style.setProperty("--i", i); });
    });
    $$(".project, .ref-list li, .research-block").forEach(function (el) { el.classList.add("rise"); });
    var watched = $$(".draw-rule, [data-stagger], .sheet__margin, .quip, .rise");
    var mo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); mo.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    watched.forEach(function (el) { mo.observe(el); });

    /* Scroll: reading progress + parallax layers (one rAF per frame) */
    var bar = $(".progress span");
    var layers = $$("[data-parallax]");
    var depthEls = $$("[data-depth]");
    var pointer = { x: 0, y: 0 };
    var ticking = false;
    var render = function () {
      ticking = false;
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.setProperty("--progress", max > 0 ? Math.min(1, y / max) : 0);
      var vh = window.innerHeight;
      depthEls.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var d = parseFloat(el.getAttribute("data-depth")) || 0;
        var lim = r.height * 0.11;
        var off = Math.max(-lim, Math.min(lim, (r.top + r.height / 2 - vh / 2) * -d));
        el.style.setProperty("--depth", off.toFixed(1) + "px");
      });
      layers.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
        var tilt = parseFloat(el.getAttribute("data-tilt")) || 0;
        el.style.setProperty("--py", (y * speed + pointer.y * tilt) + "px");
        el.style.setProperty("--px", (pointer.x * tilt) + "px");
        el.style.setProperty("--rot", (y * speed * 0.02 + pointer.x * tilt * 0.08) + "deg");
      });
    };
    var request = function () { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    render();
    window.__refreshMotion = request;

    if (finePointer) {
      /* Title art follows the pointer, gently */
      window.addEventListener("pointermove", function (e) {
        pointer.x = e.clientX / window.innerWidth - 0.5;
        pointer.y = e.clientY / window.innerHeight - 0.5;
        request();
      }, { passive: true });

      /* Spotlight that follows the cursor across cards and rows */
      document.addEventListener("pointermove", function (e) {
        var card = e.target.closest && e.target.closest("[data-spotlight], .project");
        if (!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      }, { passive: true });

      /* Magnetic buttons */
      $$("[data-magnetic]").forEach(function (btn) {
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          btn.style.setProperty("--bx", ((e.clientX - r.left - r.width / 2) * 0.25) + "px");
          btn.style.setProperty("--by", ((e.clientY - r.top - r.height / 2) * 0.35) + "px");
        });
        btn.addEventListener("pointerleave", function () {
          btn.style.setProperty("--bx", "0px");
          btn.style.setProperty("--by", "0px");
        });
      });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = $$("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); ro.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    revealables.forEach(function (el) { ro.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
