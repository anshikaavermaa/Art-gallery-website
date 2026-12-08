/**
 * VHC Art Gallery — Main Vanilla JS Runtime
 * Handles: Page veil, Live Pune IST clock, Contact Drawer, Copy-to-Clipboard,
 * Mobile Navigation, Selected Exhibitions Stack & Filters, Artists Directory & Lightbox,
 * About Milestones, and Exhibition Monograph Detail hydration.
 */
(function (global) {
  "use strict";

  function getPrefix() {
    return global.VHC_PATH_PREFIX || "";
  }

  function assetUrl(relPath) {
    return getPrefix() + relPath;
  }

  /* 1. Page Load Veil */
  function initPageVeil() {
    var veil = document.getElementById("pageVeil");
    if (!veil) return;
    requestAnimationFrame(function () {
      setTimeout(function () {
        veil.classList.add("is-cleared");
      }, 60);
    });
  }

  /* 2. Global Image Error Fallback Binding */
  function initImageFallbacks() {
    document.querySelectorAll(".media-frame img").forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "true";
      img.addEventListener("error", function () {
        if (img.parentElement) img.parentElement.classList.add("is-broken");
      });
    });
  }

  /* 3. Live Pune, India Time Clock (IST Asia/Kolkata) */
  function initPuneClock() {
    var clockEls = document.querySelectorAll("[data-pune-clock]");
    if (!clockEls.length) return;
    function updateClock() {
      try {
        var now = new Date();
        var fmt = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(now);
        clockEls.forEach(function (el) {
          el.textContent = "PUNE, " + fmt;
        });
      } catch (e) {
        clockEls.forEach(function (el) {
          el.textContent = "PUNE, IST";
        });
      }
    }
    updateClock();
    setInterval(updateClock, 30000);
  }

  /* 4. Contact Drawer + Click-to-Copy */
  var lastContactTrigger = null;
  var lastMobileTrigger = null;
  var lastLightboxTrigger = null;

  function initContactDrawer() {
    var drawer = document.getElementById("contactDrawer");
    if (!drawer) return;

    var openBtns = document.querySelectorAll("[data-open-contact]");
    var closeBtns = drawer.querySelectorAll("[data-close-contact]");

    function openDrawer(triggerEl) {
      var fromLightbox = triggerEl && triggerEl.closest && triggerEl.closest("#lightboxModal");
      if (fromLightbox && lastLightboxTrigger) {
        lastContactTrigger = lastLightboxTrigger;
      } else if (triggerEl) {
        lastContactTrigger = triggerEl;
      }
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("drawer-open");
      var closeBtn = drawer.querySelector("[data-close-contact]");
      if (closeBtn) {
        setTimeout(function () { closeBtn.focus(); }, 60);
      }
    }

    function closeDrawer() {
      var wasOpen = drawer.classList.contains("is-open");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("drawer-open");
      if (wasOpen && lastContactTrigger && typeof lastContactTrigger.focus === "function") {
        lastContactTrigger.focus();
        lastContactTrigger = null;
      }
    }

    openBtns.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        closeMobileMenu(false);
        closeLightbox(false);
        openDrawer(b);
      });
    });

    closeBtns.forEach(function (b) {
      b.addEventListener("click", closeDrawer);
    });

    global.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeDrawer();
        closeMobileMenu(true);
        closeLightbox(true);
      }
    });

    // Click-to-copy buttons & chips
    var copyBtns = document.querySelectorAll("[data-copy-value]");
    copyBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-copy-value");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
        var labelSpan = btn.querySelector("[data-copy-label]");
        if (labelSpan) {
          var originalText = labelSpan.textContent;
          btn.classList.add("is-copied");
          labelSpan.textContent = "Copied";
          setTimeout(function () {
            btn.classList.remove("is-copied");
            labelSpan.textContent = originalText;
          }, 1800);
          return;
        }
        var feedback = btn.querySelector(".copy-feedback") || (btn.parentElement && btn.parentElement.querySelector(".copy-feedback"));
        if (feedback) {
          feedback.classList.add("is-shown");
          setTimeout(function () {
            feedback.classList.remove("is-shown");
          }, 1800);
        }
      });
    });
  }

  /* 5. Mobile Menu Overlay */
  function closeMobileMenu(restoreFocus) {
    var overlay = document.getElementById("mobileMenuOverlay");
    if (!overlay) return;
    var wasOpen = overlay.classList.contains("is-open");
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    document.querySelectorAll("[data-open-mobile-menu]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false");
    });
    if (restoreFocus !== false && wasOpen && lastMobileTrigger && typeof lastMobileTrigger.focus === "function") {
      lastMobileTrigger.focus();
      lastMobileTrigger = null;
    }
  }

  function initMobileMenu() {
    var overlay = document.getElementById("mobileMenuOverlay");
    if (!overlay) return;
    var openBtns = document.querySelectorAll("[data-open-mobile-menu]");
    var closeBtn = overlay.querySelector("[data-close-mobile-menu]");

    openBtns.forEach(function (openBtn) {
      openBtn.addEventListener("click", function () {
        lastMobileTrigger = openBtn;
        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
        openBtns.forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
        document.body.classList.add("drawer-open");
        if (closeBtn) {
          setTimeout(function () { closeBtn.focus(); }, 60);
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () { closeMobileMenu(true); });
    }
  }

  /* 6. Scroll Reveal Observer */
  function initScrollReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in global)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  /* 7. Render Exhibition Archive Stack (Home & Exhibitions page) */
  function renderExhibitionStack(containerId, limit) {
    var container = document.getElementById(containerId);
    if (!container || !global.VHC_DATA) return;

    var allItems = global.VHC_DATA.exhibitions;

    function draw(filter) {
      var matching = filter && filter !== "all"
        ? allItems.filter(function (ex) { return ex.filterGroup === filter; })
        : allItems;

      var visible = limit && limit > 0 ? matching.slice(0, limit) : matching;

      container.innerHTML = "";
      if (!visible.length) {
        var emptyEl = document.createElement("div");
        emptyEl.className = "exhibition-empty";
        emptyEl.textContent = "No exhibitions match this filter category.";
        container.appendChild(emptyEl);
        return;
      }

      visible.forEach(function (ex) {
        var row = document.createElement("a");
        row.className = "exhibition-row";
        row.href = getPrefix() + "pages/exhibition-detail.html?slug=" + encodeURIComponent(ex.slug);

        var swatchesHtml = ex.colors
          .map(function (c) {
            return '<span class="palette-swatch" style="background-color:' + c + '" title="' + c + '"></span>';
          })
          .join("");

        row.innerHTML =
          '<div class="ex-col-index t-mono t-ui">' + ex.index + "</div>" +
          '<div class="ex-col-title">' +
            '<h3 class="ex-title-display">' + ex.title + "</h3>" +
            '<div class="ex-meta-inline">' +
              "<span>" + ex.artists + "</span>" +
              '<span aria-hidden="true">·</span>' +
              "<span>" + ex.dates + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="ex-col-thumb">' +
            '<div class="ex-thumb-box media-frame">' +
              '<img src="' + assetUrl(ex.image) + '" alt="' + ex.title + ' — ' + ex.artists + ' at VHC Pune" loading="lazy" />' +
              '<div class="media-fallback"><span class="t-ui">' + ex.title + "</span></div>" +
            "</div>" +
          "</div>" +
          '<div class="ex-col-details">' +
            '<span class="t-ui t-ui-muted">' + ex.category + " · " + ex.status + "</span>" +
            '<p class="t-body" style="font-size:13.5px; color: var(--ink-muted);">' + ex.summary + "</p>" +
          "</div>" +
          '<div class="ex-col-swatches">' +
            '<div class="palette-triad">' + swatchesHtml + "</div>" +
            '<span class="t-ui link-underline">View Exhibition →</span>' +
          "</div>";

        var img = row.querySelector("img");
        if (img) {
          img.addEventListener("error", function () {
            img.parentElement.classList.add("is-broken");
          });
        }
        container.appendChild(row);
      });
    }

    draw("all");

    var filterBtns = document.querySelectorAll("[data-ex-filter]");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        draw(btn.getAttribute("data-ex-filter"));
      });
    });
  }

  /* 8. Artists Directory Grid & Uncropped Portrait Lightbox Modal */
  function closeLightbox(restoreFocus) {
    var modal = document.getElementById("lightboxModal");
    if (!modal) return;
    var wasOpen = modal.classList.contains("is-open");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (restoreFocus !== false && wasOpen && lastLightboxTrigger && typeof lastLightboxTrigger.focus === "function") {
      lastLightboxTrigger.focus();
      lastLightboxTrigger = null;
    }
  }

  function initArtistsGrid() {
    var grid = document.getElementById("artistsGrid");
    var modal = document.getElementById("lightboxModal");
    if (!grid || !global.VHC_DATA) return;

    var artists = global.VHC_DATA.artists;
    artists.forEach(function (artist, i) {
      var num = String(i + 1).padStart(2, "0");
      var tile = document.createElement("article");
      tile.className = "artist-tile";
      tile.setAttribute("tabindex", "0");
      tile.setAttribute("role", "button");
      tile.setAttribute("aria-label", "View artist profile for " + artist.name);

      tile.innerHTML =
        '<div class="artist-tile-media media-frame">' +
          '<img src="' + assetUrl(artist.image) + '" alt="Portrait of ' + artist.name + ', represented artist at Vida Heydari Contemporary" style="--focal-pos: ' + (artist.focal || "center 16%") + ';" loading="lazy" />' +
          '<div class="media-fallback"><span class="t-display-md">' + artist.name + "</span></div>" +
        "</div>" +
        '<div class="artist-tile-meta">' +
          '<div class="artist-tile-top">' +
            '<h2 class="artist-tile-name">' + artist.name + "</h2>" +
            '<span class="artist-tile-index t-mono t-ui">' + num + "</span>" +
          "</div>" +
          '<span class="t-ui t-ui-muted">' + artist.origin + " · " + artist.medium + "</span>" +
        "</div>";

      var img = tile.querySelector("img");
      if (img) {
        img.addEventListener("error", function () {
          img.parentElement.classList.add("is-broken");
        });
      }

      function openArtistModal() {
        if (!modal) return;
        lastLightboxTrigger = tile;
        var lbImg = document.getElementById("lbImg");
        if (lbImg) {
          lbImg.src = assetUrl(artist.image);
          lbImg.alt = "Portrait of " + artist.name;
          if (lbImg.parentElement) lbImg.parentElement.classList.remove("is-broken");
        }
        document.getElementById("lbKicker").textContent = artist.origin + " · " + artist.medium;
        document.getElementById("lbTitle").textContent = artist.name;
        document.getElementById("lbBio").textContent = artist.bio;

        var lbExLink = document.getElementById("lbExhibitionLink");
        if (lbExLink) {
          if (artist.exhibitionSlug) {
            lbExLink.href = getPrefix() + "pages/exhibition-detail.html?slug=" + encodeURIComponent(artist.exhibitionSlug);
            lbExLink.textContent = artist.exhibitionTitle + " →";
            lbExLink.style.display = "inline-flex";
          } else if (artist.vhcUrl) {
            lbExLink.href = artist.vhcUrl;
            lbExLink.target = "_blank";
            lbExLink.rel = "noopener noreferrer";
            lbExLink.textContent = "Official VHC Dossier ↗";
            lbExLink.style.display = "inline-flex";
          } else {
            lbExLink.style.display = "none";
          }
        }

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("drawer-open");
        var closeBtn = modal.querySelector("[data-close-lightbox]");
        if (closeBtn) {
          setTimeout(function () { closeBtn.focus(); }, 60);
        }
      }

      tile.addEventListener("click", openArtistModal);
      tile.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openArtistModal();
        }
      });

      grid.appendChild(tile);
    });

    if (modal) {
      var closeBtns = modal.querySelectorAll("[data-close-lightbox]");
      closeBtns.forEach(function (closeBtn) {
        closeBtn.addEventListener("click", function () { closeLightbox(true); });
      });
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeLightbox(true);
      });
    }
  }

  /* 9. Exhibition Monograph Detail Hydration */
  function initExhibitionDetail() {
    var root = document.getElementById("exhibitionDetailRoot");
    if (!root || !global.VHC_DATA) return;

    var params = new URLSearchParams(global.location.search);
    var slug = params.get("slug");
    var list = global.VHC_DATA.exhibitions;
    var idx = list.findIndex(function (e) { return e.slug === slug; });
    if (idx === -1) idx = 0;

    var ex = list[idx];
    var prevEx = list[(idx - 1 + list.length) % list.length];
    var nextEx = list[(idx + 1) % list.length];

    document.title = ex.title + " — Vida Heydari Contemporary";
    document.getElementById("detailIndex").textContent = "Exhibition " + ex.index + " · " + ex.status;
    document.getElementById("detailTitle").textContent = ex.title;
    document.getElementById("detailArtists").textContent = ex.artists;
    document.getElementById("detailDates").textContent = ex.dates;
    document.getElementById("detailVenue").textContent = ex.venue;
    document.getElementById("detailCategory").textContent = ex.category;
    var detailImg = document.getElementById("detailImg");
    detailImg.src = assetUrl(ex.image);
    detailImg.alt = ex.title + " — " + ex.artists;

    var swatchesEl = document.getElementById("detailSwatches");
    swatchesEl.innerHTML = ex.colors
      .map(function (c) {
        return '<span class="palette-swatch" style="background-color:' + c + '" title="' + c + '"></span>';
      })
      .join("");

    var essayEl = document.getElementById("detailEssayBody");
    essayEl.innerHTML =
      '<p class="manifesto-quote" style="font-size: clamp(22px, 2.2vw, 32px);">' + ex.summary + "</p>" +
      ex.essay.map(function (p) { return '<p class="t-body">' + p + "</p>"; }).join("");

    var prevLink = document.getElementById("detailPrev");
    var nextLink = document.getElementById("detailNext");
    prevLink.href = "exhibition-detail.html?slug=" + encodeURIComponent(prevEx.slug);
    prevLink.textContent = "← " + prevEx.title;
    nextLink.href = "exhibition-detail.html?slug=" + encodeURIComponent(nextEx.slug);
    nextLink.textContent = nextEx.title + " →";
  }

  /* 10. About Page Art Fairs & Milestones Table */
  function initAboutHighlights() {
    var table = document.getElementById("aboutHighlightsTable");
    if (!table || !global.VHC_DATA) return;
    global.VHC_DATA.gallery.fairsAndHighlights.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "tabular-row";
      row.innerHTML =
        "<span>" + item.title + "</span>" +
        '<span class="tabular-mid t-ui-muted">' + item.detail + "</span>" +
        '<span class="t-mono t-ui-muted">' + item.year + "</span>";
      table.appendChild(row);
    });
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", function () {
    initPageVeil();
    initImageFallbacks();
    initPuneClock();
    initContactDrawer();
    initMobileMenu();
    initScrollReveal();

    if (global.VHCCylinder) global.VHCCylinder.init();

    renderExhibitionStack("homeExhibitionsStack", 7);
    renderExhibitionStack("allExhibitionsStack", 0);
    initArtistsGrid();
    initExhibitionDetail();
    initAboutHighlights();
  });
})(window);
