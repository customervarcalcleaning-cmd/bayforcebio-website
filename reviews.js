/* Bay Force Bio Cleaning – rotating Google reviews.
   To add a review: add an entry to REVIEWS below. Every page updates. */
(function () {
  var REVIEWS = [
    {
      name: "Adrian O.",
      text: "Bay Force Bio helped my mom with removing several bags of trash from her home, and we really appreciated their help. They were professional, respectful, and easy to work with. They made the process much easier for her and treated her situation with care. I would definitely recommend them to anyone who needs help with a difficult cleanup."
    },
    {
      name: "Annabelle J.",
      text: "I highly recommend Bay Force Bio Cleaning. They are a very professional and friendly team who communicated each step as necessary. The house looks incredible after a very challenging atmosphere to work within. We are very grateful and will pass on your details to friends for future services."
    },
    {
      name: "Jennifer S.",
      text: "I had Bay Force do some clean up work for me. I was impressed with their professionalism, punctuality and was very happy with the work they did. I plan on hiring them again in the future!"
    }
  ];

  var DELAY = 7000;

  var CSS =
    ".bf-rc{position:relative;max-width:780px;margin:0 auto}" +
    ".bf-rc-view{overflow:hidden;border-radius:12px}" +
    ".bf-rc-track{display:flex;transition:transform .6s ease}" +
    ".bf-rc-track .review-card{flex:0 0 100%;box-sizing:border-box;box-shadow:none;border:1px solid #e6e9e4}" +
    ".bf-rc-nav{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:16px}" +
    ".bf-rc-btn{width:44px;height:44px;border-radius:50%;border:1px solid #cfd6cc;background:#fff;color:#17345f;font-size:20px;line-height:1;cursor:pointer}" +
    ".bf-rc-btn:hover,.bf-rc-btn:focus-visible{border-color:#2f8a3e;color:#2f8a3e}" +
    ".bf-rc-dots{display:flex;gap:4px}" +
    ".bf-rc-dot{width:24px;height:24px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center}" +
    ".bf-rc-dot::before{content:'';width:10px;height:10px;border-radius:50%;background:#c5cdc2}" +
    ".bf-rc-dot[aria-current='true']::before{background:#2f8a3e}" +
    "@media (prefers-reduced-motion:reduce){.bf-rc-track{transition:none}}";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function card(r) {
    return '<figure class="review-card">' +
      '<div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>' +
      '<blockquote>&ldquo;' + esc(r.text) + '&rdquo;</blockquote>' +
      '<figcaption>' + esc(r.name) + ' <span>&middot; Google review</span></figcaption>' +
      '</figure>';
  }

  function build(grid) {
    var n = REVIEWS.length;
    if (!n) return;
    var i = Math.floor(Math.random() * n);
    var wrap = document.createElement("div");
    wrap.className = "bf-rc";
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-roledescription", "carousel");
    wrap.setAttribute("aria-label", "Customer reviews");
    var dots = "";
    for (var d = 0; d < n; d++) {
      dots += '<button type="button" class="bf-rc-dot" aria-label="Show review ' + (d + 1) + '"></button>';
    }
    wrap.innerHTML =
      '<div class="bf-rc-view"><div class="bf-rc-track" aria-live="polite">' + REVIEWS.map(card).join("") + "</div></div>" +
      (n > 1 ? '<div class="bf-rc-nav">' +
        '<button type="button" class="bf-rc-btn bf-rc-prev" aria-label="Previous review">&#8249;</button>' +
        '<div class="bf-rc-dots">' + dots + "</div>" +
        '<button type="button" class="bf-rc-btn bf-rc-next" aria-label="Next review">&#8250;</button>' +
        "</div>" : "");
    grid.parentNode.replaceChild(wrap, grid);

    var track = wrap.querySelector(".bf-rc-track");
    var dotEls = wrap.querySelectorAll(".bf-rc-dot");
    function show(k) {
      i = (k + n) % n;
      track.style.transform = "translateX(" + (-100 * i) + "%)";
      for (var j = 0; j < dotEls.length; j++) dotEls[j].setAttribute("aria-current", j === i ? "true" : "false");
    }
    show(i);
    if (n < 2) return;

    var paused = false, timer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function start() {
      if (reduce) return;
      clearInterval(timer);
      timer = setInterval(function () { if (!paused && !document.hidden) show(i + 1); }, DELAY);
    }
    wrap.querySelector(".bf-rc-prev").addEventListener("click", function () { show(i - 1); start(); });
    wrap.querySelector(".bf-rc-next").addEventListener("click", function () { show(i + 1); start(); });
    for (var j = 0; j < dotEls.length; j++) {
      (function (k) { dotEls[k].addEventListener("click", function () { show(k); start(); }); })(j);
    }
    wrap.addEventListener("mouseenter", function () { paused = true; });
    wrap.addEventListener("mouseleave", function () { paused = false; });
    wrap.addEventListener("focusin", function () { paused = true; });
    wrap.addEventListener("focusout", function () { paused = false; });

    var sx = null;
    track.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { show(dx < 0 ? i + 1 : i - 1); start(); }
      sx = null;
    });
    start();
  }

  function init() {
    var grids = document.querySelectorAll(".reviews-section .reviews-grid");
    if (!grids.length) return;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    for (var g = 0; g < grids.length; g++) build(grids[g]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* BBB Accredited Business seal in the footer of every page that loads this script. */
(function () {
  var SEAL = '<a href="https://www.bbb.org/us/ca/rohnert-park/profile/cleaning-services/var-cal-cleaning-services-1116-971574/#sealclick" target="_blank" rel="nofollow"><img src="https://seal-goldengate.bbb.org/seals/blue-seal-280-80-bbb-971574.png" style="border: 0;" alt="Var-Cal Cleaning Services BBB Business Review" width="280" height="80" loading="lazy" /></a>';
  function addSeal() {
    /* BBB seal removed 2026-12-29 until use on bayforcebio.com is confirmed with BBB; keep the sister-company note. */
    var f = document.querySelector("footer");
    if (!f || f.querySelector(".trust-badges")) return;
    var d = document.createElement("div");
    d.className = "trust-badges";
    d.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;align-items:center;margin:12px 0;";
    d.innerHTML = '<p style="width:100%;text-align:center;font-size:13px;margin:0;">Bay Force Bio Cleaning is a sister company of Var-Cal Cleaning Services.</p>';
    var info = f.querySelector(".footer-info");
    if (info) f.insertBefore(d, info); else f.appendChild(d);
  }
  function addHeaderSeal() {
    var h = document.querySelector("header");
    if (!h || h.querySelector(".header-seal")) return;
    var nav = h.querySelector("nav");
    var d = document.createElement("div");
    d.className = "header-seal";
    d.innerHTML = SEAL.replace(' loading="lazy"', "");
    if (nav) nav.parentNode.insertBefore(d, nav); else h.appendChild(d);
  }
  function run() { addSeal(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();

/* Before & after carousel */
(function(){
  function init(){
    document.querySelectorAll('.ba-gallery .ba-grid').forEach(function(grid){
      if(grid.parentNode.classList.contains('ba-carousel')) return;
      var wrap=document.createElement('div'); wrap.className='ba-carousel';
      grid.parentNode.insertBefore(wrap,grid); wrap.appendChild(grid);
      var prev=document.createElement('button'), next=document.createElement('button');
      prev.className='ba-nav ba-prev'; next.className='ba-nav ba-next';
      prev.setAttribute('aria-label','Previous photos'); next.setAttribute('aria-label','Next photos');
      prev.innerHTML='&#8249;'; next.innerHTML='&#8250;';
      wrap.appendChild(prev); wrap.appendChild(next);
      var dots=document.createElement('div'); dots.className='ba-dots'; wrap.parentNode.insertBefore(dots,wrap.nextSibling);
      var items=grid.querySelectorAll('.ba-item');
      function step(){ return items.length>1 ? items[1].offsetLeft-items[0].offsetLeft : grid.clientWidth; }
      function perView(){ return Math.max(1,Math.round(grid.clientWidth/step())); }
      function pages(){ return Math.max(1,items.length-perView()+1); }
      function idx(){ return Math.round(grid.scrollLeft/step()); }
      function draw(){
        var n=pages(), i=Math.min(idx(),n-1);
        if(dots.children.length!==n){ dots.innerHTML=''; for(var k=0;k<n;k++){ var d=document.createElement('button'); d.setAttribute('aria-label','Go to photo '+(k+1)); (function(k){d.onclick=function(){grid.scrollTo({left:k*step(),behavior:'smooth'});};})(k); dots.appendChild(d);} }
        for(var k=0;k<dots.children.length;k++) dots.children[k].classList.toggle('on',k===i);
        prev.disabled=grid.scrollLeft<=2; next.disabled=grid.scrollLeft>=grid.scrollWidth-grid.clientWidth-2;
        dots.style.display=n>1?'flex':'none'; prev.style.display=next.style.display=n>1?'':'none';
      }
      prev.onclick=function(){ grid.scrollTo({left:Math.max(0,idx()-1)*step(),behavior:'smooth'}); };
      next.onclick=function(){ grid.scrollTo({left:Math.min(pages()-1,idx()+1)*step(),behavior:'smooth'}); };
      grid.addEventListener('scroll',function(){ window.requestAnimationFrame(draw); });
      window.addEventListener('resize',draw); draw();
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

/* Website phone click tracking (Google Ads secondary conversion).
   Fires only when a visitor taps a tel: link. Page views never trigger it.
   BF_PHONE_CLICK_LABEL is filled in once the "Website phone click" conversion
   action exists in the Bay Force Google Ads account. */
(function () {
  var BF_PHONE_CLICK_LABEL = "5xgbCOju2dIdEOi64u1E";
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!a || typeof window.gtag !== "function") return;
    if (BF_PHONE_CLICK_LABEL) {
      window.gtag("event", "conversion", { send_to: "AW-18483813736/" + BF_PHONE_CLICK_LABEL });
    }
  }, true);
})();

/* Short estimate forms on service pages (2026-12-29): same Formspree endpoint and the same
   "Form submit" Google Ads conversion as the home page form; fires only after Formspree accepts. */
(function () {
  function init() {
    var forms = document.querySelectorAll("form.quick-estimate");
    Array.prototype.forEach.call(forms, function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (form.dataset.sending === "1") return; /* block double submits = no duplicate conversions */
        form.dataset.sending = "1";
        var btn = form.querySelector("button[type=submit]");
        var txt = btn ? btn.textContent : "";
        if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
        fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("bad");
            if (typeof window.gtag === "function") {
              window.gtag("event", "conversion", { send_to: "AW-18483813736/EUc2CN-muY0dEOi64u1E", value: 1.0, currency: "USD" });
            }
            form.reset(); form.hidden = true;
            var ok = form.parentNode.querySelector(".qe-success");
            if (ok) { ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
          })
          .catch(function () {
            form.dataset.sending = "";
            alert("There was a problem sending your request. Please try again or call us at (707) 332-6075.");
            if (btn) { btn.disabled = false; btn.textContent = txt; }
          });
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
