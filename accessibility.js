(function () {
  const PREFIX = 'a11y';
  const FONT_KEY = PREFIX + '-font';
  const CONTRAST_KEY = PREFIX + '-contrast';
  const defaultFont = 100;

  function getFont() {
    return parseInt(localStorage.getItem(FONT_KEY) || '100', 10);
  }
  function setFont(v) {
    localStorage.setItem(FONT_KEY, String(v));
    applyFont(v);
  }
  function applyFont(v) {
    document.documentElement.style.fontSize = v + '%';
    const badge = document.getElementById('a11yFontVal');
    if (badge) badge.textContent = v + '%';
  }

  function getContrast() {
    return localStorage.getItem(CONTRAST_KEY) === 'true';
  }
  function setContrast(on) {
    localStorage.setItem(CONTRAST_KEY, on ? 'true' : 'false');
    applyContrast(on);
  }
  function applyContrast(on) {
    document.body.classList.toggle('high-contrast', on);
    const badge = document.getElementById('a11yContrastVal');
    if (badge) badge.textContent = on ? 'ON' : 'OFF';
  }

let speaking = false;
  function speakPage() {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      updateSpeakBtn();
      return;
    }
    const text = document.body.innerText.replace(/\s+/g, ' ').trim();
    if (!text) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = getSpeechLang();
    u.rate = 1;
    u.onend = function () { speaking = false; updateSpeakBtn(); };
    u.onerror = function () { speaking = false; updateSpeakBtn(); };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    speaking = true;
    updateSpeakBtn();
  }
  function getSpeechLang() {
    const lang = (window.i18n && window.i18n.getLang()) || 'en';
    const map = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', mr: 'mr-IN' };
    return map[lang] || 'en-IN';
  }
  function updateSpeakBtn() {
    const btn = document.getElementById('a11ySpeakBtn');
    if (btn) btn.textContent = speaking ? '⏹ Stop Reading' : '🔊 Read Aloud';
  }

function buildPanel() {
    if (document.getElementById('a11yPanel')) return;

    const fab = document.createElement('button');
    fab.id = 'a11yFab';
    fab.title = 'Accessibility options';
    fab.setAttribute('aria-label', 'Open accessibility options');
    fab.textContent = '♿';
    fab.addEventListener('click', function () {
      const panel = document.getElementById('a11yPanel');
      panel.classList.toggle('open');
    });
    document.body.appendChild(fab);

    const panel = document.createElement('div');
    panel.id = 'a11yPanel';
    panel.className = 'a11y-panel';
    panel.innerHTML =
      '<div class="a11y-header">' +
      '<strong>Accessibility</strong>' +
      '<button id="a11yClose" aria-label="Close accessibility panel">×</button>' +
      '</div>' +

      '<div class="a11y-group">' +
      '<label class="a11y-label">Text Size</label>' +
      '<div class="a11y-row">' +
      '<button id="a11yFontMinus" aria-label="Decrease text size">A−</button>' +
      '<span id="a11yFontVal" class="a11y-val">' + getFont() + '%</span>' +
      '<button id="a11yFontPlus" aria-label="Increase text size">A+</button>' +
      '</div>' +
      '</div>' +

      '<div class="a11y-group">' +
      '<label class="a11y-label">High Contrast</label>' +
      '<div class="a11y-row">' +
      '<button id="a11yContrast" aria-label="Toggle high contrast">' +
      '<span id="a11yContrastVal">' + (getContrast() ? 'ON' : 'OFF') + '</span>' +
      '</button>' +
      '</div>' +
      '</div>' +

      '<div class="a11y-group">' +
      '<label class="a11y-label">Read Aloud</label>' +
      '<div class="a11y-row">' +
      '<button id="a11ySpeakBtn" aria-label="Toggle read aloud">' +
      '<span>🔊 Read Aloud</span>' +
      '</button>' +
      '</div>' +
      '</div>' +

      '<div class="a11y-group">' +
      '<label class="a11y-label">Reset</label>' +
      '<div class="a11y-row">' +
      '<button id="a11yReset" aria-label="Reset all accessibility settings">Reset All</button>' +
      '</div>' +
      '</div>';

    document.body.appendChild(panel);

    document.getElementById('a11yClose').addEventListener('click', function () {
      panel.classList.remove('open');
    });
    document.getElementById('a11yFontPlus').addEventListener('click', function () {
      setFont(Math.min(getFont() + 10, 150));
    });
    document.getElementById('a11yFontMinus').addEventListener('click', function () {
      setFont(Math.max(getFont() - 10, 80));
    });
    document.getElementById('a11yContrast').addEventListener('click', function () {
      setContrast(!getContrast());
    });
    document.getElementById('a11ySpeakBtn').addEventListener('click', speakPage);
    document.getElementById('a11yReset').addEventListener('click', function () {
      setFont(defaultFont);
      setContrast(false);
      window.speechSynthesis && window.speechSynthesis.cancel();
      speaking = false;
      updateSpeakBtn();
    });
  }

  function init() {
    applyFont(getFont());
    applyContrast(getContrast());
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', buildPanel);
    } else {
      buildPanel();
    }
  }

  init();
})();
