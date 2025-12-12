// Offscreen document for audio playback using Web Speech API
// Service workers can't use SpeechSynthesis API, so we use an offscreen document

let currentUtterance = null;
let isPaused = false;

console.log('[Offscreen] Offscreen document loaded');

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Offscreen] Message received:', request.action);

  switch (request.action) {
    case 'speak':
      speak(request.text, request.speed, request.voice);
      sendResponse({ success: true });
      break;

    case 'pauseSpeech':
      pauseSpeech();
      sendResponse({ success: true });
      break;

    case 'stopSpeech':
      stopSpeech();
      sendResponse({ success: true });
      break;

    case 'resumeSpeech':
      resumeSpeech();
      sendResponse({ success: true });
      break;

    case 'getVoices':
      const voices = speechSynthesis.getVoices();
      sendResponse({ voices: voices.map(v => ({ name: v.name, lang: v.lang })) });
      break;

    default:
      sendResponse({ success: false, error: 'Unknown action' });
  }

  return true;
});

function speak(text, speed = 1.0, voiceName = null) {
  console.log('[Offscreen] Speaking text, length:', text.length, 'speed:', speed);

  // Stop any existing speech
  if (currentUtterance) {
    speechSynthesis.cancel();
    currentUtterance = null;
  }

  // Create new utterance
  currentUtterance = new SpeechSynthesisUtterance(text);

  // Set speed (rate in Web Speech API)
  currentUtterance.rate = speed;

  // Set voice if specified
  if (voiceName) {
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(v => v.name === voiceName);
    if (voice) {
      currentUtterance.voice = voice;
      console.log('[Offscreen] Using voice:', voice.name);
    }
  }

  // Event handlers
  currentUtterance.onstart = () => {
    console.log('[Offscreen] Speech started');
    isPaused = false;
    chrome.runtime.sendMessage({ action: 'speechStarted' });
  };

  currentUtterance.onend = () => {
    console.log('[Offscreen] Speech ended');
    currentUtterance = null;
    isPaused = false;
    chrome.runtime.sendMessage({ action: 'speechEnded' });
  };

  currentUtterance.onerror = (error) => {
    console.error('[Offscreen] Speech error:', error);
    currentUtterance = null;
    isPaused = false;
    chrome.runtime.sendMessage({ action: 'speechError', error: error.error });
  };

  currentUtterance.onpause = () => {
    console.log('[Offscreen] Speech paused');
    isPaused = true;
    chrome.runtime.sendMessage({ action: 'speechPaused' });
  };

  currentUtterance.onresume = () => {
    console.log('[Offscreen] Speech resumed');
    isPaused = false;
    chrome.runtime.sendMessage({ action: 'speechResumed' });
  };

  // Speak
  speechSynthesis.speak(currentUtterance);
}

function pauseSpeech() {
  console.log('[Offscreen] Pause requested');
  if (speechSynthesis.speaking && !speechSynthesis.paused) {
    speechSynthesis.pause();
  }
}

function stopSpeech() {
  console.log('[Offscreen] Stop requested');
  speechSynthesis.cancel();
  currentUtterance = null;
  isPaused = false;
}

function resumeSpeech() {
  console.log('[Offscreen] Resume requested');
  if (speechSynthesis.paused) {
    speechSynthesis.resume();
  }
}

// Load voices when they're ready
speechSynthesis.onvoiceschanged = () => {
  const voices = speechSynthesis.getVoices();
  console.log('[Offscreen] Voices loaded:', voices.length);
};
