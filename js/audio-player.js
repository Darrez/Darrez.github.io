/* ==========================================================================
   MOTOR DE AUDIO REAL (Pasillo_fondo.mp3 + Testimonios .wav + Auto-ducking)
   ========================================================================== */

const AudioEngine = (function () {
  // 1. Música ambiental en bucle continuo
  const ambientAudio = new Audio(CELIA_DATA.ambientAudio.src);
  ambientAudio.loop = true;
  ambientAudio.volume = 0.45;

  // 2. Reproductor único para los testimonios de Hercilia (.wav)
  const testimonialAudio = new Audio();

  let userAmbientVolume = 0.45;
  let isDucking = false;
  let activeButtonEl = null;

  // Referencias DOM
  const ambientToggleBtn = document.getElementById("ambient-toggle-btn");
  const ambientIcon = document.getElementById("ambient-icon");
  const ambientVolumeSlider = document.getElementById("ambient-volume");

  const popupEl = document.getElementById("testimonial-popup");
  const popupTitleEl = document.getElementById("popup-title");
  const popupPlayBtn = document.getElementById("popup-play-btn");
  const popupCloseBtn = document.getElementById("popup-close-btn");
  const popupSeek = document.getElementById("popup-seek");
  const popupTime = document.getElementById("popup-time");
  const waveformEl = document.getElementById("waveform-bars");

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  // Atenúa suavemente el pasillo de fondo cuando habla la abuela
  function setDucking(shouldDuck) {
    isDucking = shouldDuck;
    if (!ambientAudio.paused) {
      ambientAudio.volume = shouldDuck ? userAmbientVolume * 0.18 : userAmbientVolume;
    }
  }

  // Controles de la consola flotante compacta
  if (ambientToggleBtn) {
    ambientToggleBtn.addEventListener("click", () => {
      if (ambientAudio.paused) {
        ambientAudio.volume = isDucking ? userAmbientVolume * 0.18 : userAmbientVolume;
        ambientAudio.play().catch(() => {});
      } else {
        ambientAudio.pause();
      }
    });

    ambientAudio.addEventListener("play", () => {
      ambientIcon.textContent = "❚❚";
    });

    ambientAudio.addEventListener("pause", () => {
      ambientIcon.textContent = "▶";
    });
  }

  if (ambientVolumeSlider) {
    ambientVolumeSlider.addEventListener("input", (e) => {
      userAmbientVolume = parseFloat(e.target.value);
      ambientAudio.volume = isDucking ? userAmbientVolume * 0.18 : userAmbientVolume;
    });
  }

  // Reproducir un testimonio real desde cualquier capítulo
  function playTestimonial(audioConfig, buttonElement) {
    if (activeButtonEl && activeButtonEl !== buttonElement) {
      activeButtonEl.classList.remove("is-active");
    }
    activeButtonEl = buttonElement;
    if (activeButtonEl) {
      activeButtonEl.classList.add("is-active");
    }

    popupTitleEl.textContent = audioConfig.titulo;
    popupEl.hidden = false;

    const isSameSource = testimonialAudio.src.endsWith(encodeURI(audioConfig.src)) ||
      testimonialAudio.getAttribute("data-src") === audioConfig.src;

    if (!isSameSource) {
      testimonialAudio.src = audioConfig.src;
      testimonialAudio.setAttribute("data-src", audioConfig.src);
      popupSeek.value = 0;
      popupTime.textContent = "0:00";
    }

    testimonialAudio.play().catch((err) => {
      console.warn("No se pudo iniciar el audio:", err);
    });
  }

  // Eventos del reproductor emergente
  if (popupPlayBtn) {
    popupPlayBtn.addEventListener("click", () => {
      if (testimonialAudio.paused) {
        testimonialAudio.play().catch(() => {});
      } else {
        testimonialAudio.pause();
      }
    });
  }

  if (popupCloseBtn) {
    popupCloseBtn.addEventListener("click", () => {
      testimonialAudio.pause();
      testimonialAudio.currentTime = 0;
      popupEl.hidden = true;
      setDucking(false);
      if (activeButtonEl) {
        activeButtonEl.classList.remove("is-active");
        activeButtonEl = null;
      }
    });
  }

  if (popupSeek) {
    popupSeek.addEventListener("input", () => {
      if (testimonialAudio.duration) {
        testimonialAudio.currentTime = (popupSeek.value / 100) * testimonialAudio.duration;
      }
    });
  }

  testimonialAudio.addEventListener("play", () => {
    popupPlayBtn.textContent = "❚❚";
    waveformEl.classList.add("is-playing");
    setDucking(true);
  });

  testimonialAudio.addEventListener("pause", () => {
    popupPlayBtn.textContent = "▶";
    waveformEl.classList.remove("is-playing");
    setDucking(false);
  });

  testimonialAudio.addEventListener("ended", () => {
    popupPlayBtn.textContent = "▶";
    waveformEl.classList.remove("is-playing");
    popupSeek.value = 0;
    setDucking(false);
    if (activeButtonEl) {
      activeButtonEl.classList.remove("is-active");
    }
  });

  testimonialAudio.addEventListener("timeupdate", () => {
    popupTime.textContent = formatTime(testimonialAudio.currentTime);
    if (testimonialAudio.duration) {
      popupSeek.value = (testimonialAudio.currentTime / testimonialAudio.duration) * 100;
    }
  });

  return {
    playTestimonial
  };
})();