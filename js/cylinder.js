/**
 * VHC 3D Cylinder Showcase Wheel
 * Recreates the interactive curved exhibition carousel & synchronized HUD from huyml.co
 */
(function (global) {
  "use strict";

  function initCylinderHero() {
    var viewport = document.getElementById("cylinderViewport");
    var ring = document.getElementById("cylinderRing");
    if (!viewport || !ring || !global.VHC_DATA) return;

    var items = global.VHC_DATA.exhibitions;
    var total = items.length;
    var stepAngle = 360 / total;

    // HUD elements
    var elArtists = document.getElementById("hudArtists");
    var elStatus = document.getElementById("hudStatus");
    var elDates = document.getElementById("hudDates");
    var elVenue = document.getElementById("hudVenue");
    var elTitle = document.getElementById("hudTitle");
    var elSummary = document.getElementById("hudSummary");
    var elSwatches = document.getElementById("hudSwatches");
    var elViewLink = document.getElementById("hudViewLink");
    var elDigitTens = document.getElementById("odoTens");
    var elDigitOnes = document.getElementById("odoOnes");
    var elTotal = document.getElementById("odoTotal");
    var prevBtn = document.getElementById("wheelPrev");
    var nextBtn = document.getElementById("wheelNext");

    if (elTotal) {
      elTotal.textContent = "/ " + String(total).padStart(2, "0");
    }

    // Build slides around a horizontal 3D cylinder
    var slides = [];
    items.forEach(function (ex, idx) {
      var slide = document.createElement("div");
      slide.className = "cylinder-slide media-frame";
      slide.setAttribute("role", "button");
      slide.setAttribute("tabindex", "0");
      slide.setAttribute("aria-label", ex.title + " by " + ex.artists);

      var img = document.createElement("img");
      img.src = ex.image;
      img.alt = ex.title + " — " + ex.artists + " at VHC Pune";
      img.loading = idx < 4 ? "eager" : "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", function () {
        slide.classList.add("is-broken");
      });

      var fallback = document.createElement("div");
      fallback.className = "media-fallback";
      fallback.innerHTML =
        '<span class="t-ui t-ui-muted">' + ex.dates + "</span>" +
        '<strong class="t-display-md">' + ex.title + "</strong>";

      slide.appendChild(img);
      slide.appendChild(fallback);

      slide.addEventListener("click", function () {
        if (Math.abs(dragMoved) > 8) return;
        if (idx === activeIdx) {
          global.location.href = "pages/exhibition-detail.html?slug=" + encodeURIComponent(ex.slug);
        } else {
          goToIndex(idx);
        }
      });

      slide.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          global.location.href = "pages/exhibition-detail.html?slug=" + encodeURIComponent(ex.slug);
        }
      });

      ring.appendChild(slide);
      slides.push(slide);
    });

    // State
    var currentAngle = 0;
    var targetAngle = 0;
    var activeIdx = 0;
    var isDragging = false;
    var startX = 0;
    var startAngle = 0;
    var dragMoved = 0;
    var lastWheelTime = 0;
    var blurTimer = null;

    function getRadius() {
      var w = ring.offsetWidth || 380;
      var base = Math.round((w / 2) / Math.tan(Math.PI / total));
      var extra = global.innerWidth < 768 ? 36 : (global.innerWidth < 1280 ? 96 : 140);
      return Math.max(global.innerWidth < 768 ? 300 : 440, base + extra);
    }

    function layoutRing() {
      var radius = getRadius();
      slides.forEach(function (slide, idx) {
        var theta = idx * stepAngle;
        slide.style.transform = "rotateY(" + theta + "deg) translateZ(" + radius + "px)";
      });
      ring.style.transform = "translateZ(" + (-radius * 0.90) + "px) rotateY(" + currentAngle + "deg)";
    }

    function updateOdometer(numStr) {
      if (!elDigitTens || !elDigitOnes) return;
      var tens = parseInt(numStr[0], 10) || 0;
      var ones = parseInt(numStr[1], 10) || 0;
      elDigitTens.style.transform = "translateY(-" + tens + "em)";
      elDigitOnes.style.transform = "translateY(-" + ones + "em)";
    }

    function syncHud(idx) {
      var ex = items[idx];
      if (!ex) return;

      var blurEls = document.querySelectorAll("[data-hud-blur]");
      blurEls.forEach(function (el) {
        el.classList.add("is-updating");
      });

      clearTimeout(blurTimer);
      blurTimer = setTimeout(function () {
        if (elArtists) elArtists.textContent = ex.artists;
        if (elStatus) elStatus.textContent = ex.status;
        if (elDates) elDates.textContent = ex.dates;
        if (elVenue) elVenue.textContent = ex.category;
        if (elTitle) elTitle.textContent = ex.title;
        if (elSummary) elSummary.textContent = ex.summary;
        if (elViewLink) {
          elViewLink.href = "pages/exhibition-detail.html?slug=" + encodeURIComponent(ex.slug);
        }
        if (elSwatches) {
          elSwatches.innerHTML = ex.colors
            .map(function (c) {
              return '<span class="palette-swatch" style="background-color:' + c + '" title="' + c + '"></span>';
            })
            .join("");
        }
        updateOdometer(ex.index);
        blurEls.forEach(function (el) {
          el.classList.remove("is-updating");
        });
      }, 95);
    }

    function mod(n, m) {
      return ((n % m) + m) % m;
    }

    function updateSlideDepth() {
      var radius = getRadius();
      ring.style.transform = "translateZ(" + (-radius * 0.90) + "px) rotateY(" + currentAngle + "deg)";

      var rawIdx = Math.round(-currentAngle / stepAngle);
      var normalized = mod(rawIdx, total);
      if (normalized !== activeIdx) {
        activeIdx = normalized;
        syncHud(activeIdx);
      }

      slides.forEach(function (slide, idx) {
        var rel = ((idx * stepAngle + currentAngle) % 360 + 540) % 360 - 180;
        var absRel = Math.abs(rel);
        var visibleOpacity = absRel > 105 ? 0.06 : Math.max(0.18, 1 - (absRel / 115));
        slide.style.opacity = visibleOpacity.toFixed(3);
        var isActive = idx === activeIdx;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-current", isActive ? "true" : "false");
        slide.style.pointerEvents = absRel > 95 ? "none" : "auto";
        slide.tabIndex = absRel > 65 ? -1 : 0;
      });
    }

    function goToIndex(idx) {
      var currentRounded = Math.round(-targetAngle / stepAngle);
      var currentMod = mod(currentRounded, total);
      var diff = idx - currentMod;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      targetAngle = -(currentRounded + diff) * stepAngle;
    }

    function step(delta) {
      targetAngle -= delta * stepAngle;
    }

    // Pointer drag interaction
    viewport.addEventListener("pointerdown", function (e) {
      isDragging = true;
      dragMoved = 0;
      startX = e.clientX;
      startAngle = targetAngle;
      viewport.classList.add("is-grabbing");
    });

    global.addEventListener("pointermove", function (e) {
      if (!isDragging) return;
      var dx = e.clientX - startX;
      dragMoved = dx;
      targetAngle = startAngle + dx * 0.22;
    });

    global.addEventListener("pointerup", function () {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-grabbing");
      // Snap cleanly to nearest exhibition slot
      targetAngle = Math.round(targetAngle / stepAngle) * stepAngle;
    });

    // Horizontal trackpad / Shift+Wheel or button steps
    viewport.addEventListener(
      "wheel",
      function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
          e.preventDefault();
          var now = Date.now();
          if (now - lastWheelTime > 180) {
            step(e.deltaX > 0 ? 1 : -1);
            lastWheelTime = now;
          }
        }
      },
      { passive: false }
    );

    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    global.addEventListener("keydown", function (e) {
      if (document.body.classList.contains("drawer-open")) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });

    global.addEventListener("resize", layoutRing);

    // Smooth animation loop
    function tick() {
      currentAngle += (targetAngle - currentAngle) * 0.11;
      updateSlideDepth();
      requestAnimationFrame(tick);
    }

    layoutRing();
    syncHud(0);
    tick();
  }

  global.VHCCylinder = {
    init: initCylinderHero
  };
})(window);
