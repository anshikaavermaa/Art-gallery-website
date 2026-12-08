/**
 * VHC Ambient Gallery Audio Engine
 * Mirrors huyml.co persistent Audio On / Off toggle using Web Audio API (no external MP3 files needed)
 */
(function (global) {
  "use strict";

  var ctx = null;
  var masterGain = null;
  var isPlaying = false;
  var oscNodes = [];

  function initContext() {
    if (ctx) return;
    var AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);

    // Warm gallery harmonic chord (A2, E3, B3) filtered softly
    var filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    filter.connect(masterGain);

    var freqs = [110, 164.81, 246.94];
    freqs.forEach(function (f, i) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      g.gain.value = i === 0 ? 0.25 : 0.1;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      oscNodes.push(osc);
    });
  }

  function updateButtons() {
    var btns = document.querySelectorAll("[data-audio-toggle]");
    btns.forEach(function (btn) {
      var stateEl = btn.querySelector("[data-audio-state]");
      if (stateEl) {
        stateEl.textContent = isPlaying ? "On" : "Off";
      }
      btn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    });
  }

  function toggle() {
    initContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    var now = ctx.currentTime;
    if (isPlaying) {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0, now, 0.18);
      isPlaying = false;
    } else {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.09, now, 0.35);
      isPlaying = true;
    }
    try {
      sessionStorage.setItem("vhc_audio", isPlaying ? "on" : "off");
    } catch (e) {}
    updateButtons();
  }

  function bind() {
    var btns = document.querySelectorAll("[data-audio-toggle]");
    btns.forEach(function (btn) {
      btn.addEventListener("click", toggle);
    });
    updateButtons();
  }

  global.VHCAudio = {
    bind: bind,
    toggle: toggle
  };
})(window);
