/* =========================================================
   MathCloud Tutorial — Read Aloud (Web Speech API)
   Picks the most natural-sounding available voice rather than
   the default robotic one, and strips MathJax/HTML markup
   before speaking so equations don't get read as raw LaTeX.
   ========================================================= */
const MCTts = (() => {
  let voices = [];
  let preferredVoice = null;
  let utterance = null;
  let speakingBtn = null;

  function loadVoices() {
    voices = speechSynthesis.getVoices();
    // Prefer well-known higher-quality/natural voices across platforms.
    const priorityNames = [
      'Google UK English Female', 'Google US English', 'Microsoft Aria Online (Natural)',
      'Microsoft Jenny Online (Natural)', 'Samantha', 'Daniel', 'Microsoft Libby Online (Natural)'
    ];
    preferredVoice =
      voices.find(v => priorityNames.some(n => v.name.includes(n))) ||
      voices.find(v => /en-(US|GB|NG)/i.test(v.lang) && /Natural|Neural|Online/i.test(v.name)) ||
      voices.find(v => /en-(US|GB|NG)/i.test(v.lang) && v.localService === false) ||
      voices.find(v => /en/i.test(v.lang)) ||
      voices[0];
  }
  speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();

  function stripForSpeech(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    // Remove raw LaTeX delimiters so equations aren't read literally
    let text = div.textContent || div.innerText || '';
    text = text.replace(/\\\(|\\\)|\\\[|\\\]/g, ' ').replace(/\$\$?/g, ' ');
    return text.replace(/\s+/g, ' ').trim();
  }

  function speak(html, btn) {
    if (!('speechSynthesis' in window)) {
      MCModal.warn('Read-aloud unavailable', 'Your browser does not support text-to-speech.');
      return;
    }
    if (speechSynthesis.speaking) { stop(); if (btn === speakingBtn) return; }
    const text = stripForSpeech(html);
    if (!text) return;
    utterance = new SpeechSynthesisUtterance(text);
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = 0.98;
    utterance.pitch = 1;
    speakingBtn = btn || null;
    if (speakingBtn) { speakingBtn.classList.add('speaking'); speakingBtn.innerHTML = '⏸ Stop reading'; }
    utterance.onend = utterance.onerror = () => {
      if (speakingBtn) { speakingBtn.classList.remove('speaking'); speakingBtn.innerHTML = '🔊 Read aloud'; }
      speakingBtn = null;
    };
    speechSynthesis.speak(utterance);
  }

  function stop() {
    speechSynthesis.cancel();
    if (speakingBtn) { speakingBtn.classList.remove('speaking'); speakingBtn.innerHTML = '🔊 Read aloud'; }
    speakingBtn = null;
  }

  function toggle(html, btn) {
    if (speechSynthesis.speaking && btn === speakingBtn) { stop(); } else { speak(html, btn); }
  }

  return { speak, stop, toggle };
})();
