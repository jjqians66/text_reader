// Background Service Worker for Read 4 Me Extension
// Uses Web Speech API (FREE!)

// State management
let currentText = null;
let isPlaying = false;
let currentSpeed = 1.0;

// Initialize default settings
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(['defaultSpeed', 'selectedVoice', 'autoPlay'], (result) => {
    if (!result.defaultSpeed) {
      chrome.storage.sync.set({ defaultSpeed: 1.0 });
    }
    if (result.autoPlay === undefined) {
      chrome.storage.sync.set({ autoPlay: true });
    }
  });
});

// Ensure offscreen document exists
async function ensureOffscreenDocument() {
  const existingContexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT']
  });

  if (existingContexts.length > 0) {
    return;
  }

  await chrome.offscreen.createDocument({
    url: 'offscreen.html',
    reasons: ['AUDIO_PLAYBACK'],
    justification: 'Text-to-speech audio playback'
  });

  console.log('[Background] Offscreen document created');
}

// Listen for messages from content script, popup, and offscreen document
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[Background] Message received:', request.action);

  if (request.action === 'readText') {
    handleReadText(request.text, request.speed);
    sendResponse({ success: true });
  } else if (request.action === 'play') {
    playCurrentText();
    sendResponse({ success: true });
  } else if (request.action === 'pause') {
    pauseSpeech();
    sendResponse({ success: true });
  } else if (request.action === 'stop') {
    stopSpeech();
    sendResponse({ success: true });
  } else if (request.action === 'setSpeed') {
    setSpeed(request.speed);
    sendResponse({ success: true });
  } else if (request.action === 'getStatus') {
    sendResponse({
      isPlaying,
      currentText,
      currentSpeed
    });
  } else if (request.action === 'speechStarted') {
    isPlaying = true;
    updateStatus('playing', 'Reading...');
  } else if (request.action === 'speechEnded') {
    isPlaying = false;
    updateStatus('ready', 'Reading complete');
  } else if (request.action === 'speechError') {
    isPlaying = false;
    updateStatus('error', 'Speech error');
  } else if (request.action === 'speechPaused') {
    isPlaying = false;
    updateStatus('paused', 'Paused');
  } else if (request.action === 'speechResumed') {
    isPlaying = true;
    updateStatus('playing', 'Reading...');
  }
  return true;
});

// Handle text reading request
async function handleReadText(text, speed = null) {
  console.log('[HandleReadText] Called with text length:', text?.length, 'speed:', speed);

  if (!text || text.trim().length === 0) {
    console.error('[HandleReadText] No text provided');
    updateStatus('error', 'Please select text to read');
    return;
  }

  // Stop any current playback
  await stopSpeech();

  // Get settings
  const settings = await chrome.storage.sync.get(['defaultSpeed', 'selectedVoice', 'autoPlay']);
  console.log('[HandleReadText] Settings:', settings);

  currentText = text;
  currentSpeed = speed || settings.defaultSpeed || 1.0;

  // Auto-play if enabled
  if (settings.autoPlay !== false) {
    await speak(text, currentSpeed, settings.selectedVoice);
  } else {
    updateStatus('ready', 'Text ready. Click play to start reading.');
  }
}

// Speak text using Web Speech API (via offscreen document)
async function speak(text, speed, voice = null) {
  try {
    console.log('[Speak] Starting speech');

    // Ensure offscreen document exists
    await ensureOffscreenDocument();

    // Send to offscreen document for speech
    isPlaying = true;
    updateStatus('playing', 'Reading...');

    await chrome.runtime.sendMessage({
      action: 'speak',
      text: text,
      speed: speed,
      voice: voice
    });

  } catch (error) {
    isPlaying = false;
    console.error('[Speak] Error:', error);
    updateStatus('error', 'Failed to start speech');
  }
}

// Play current text
async function playCurrentText() {
  if (!currentText) {
    updateStatus('error', 'No text selected');
    return;
  }

  const settings = await chrome.storage.sync.get(['selectedVoice']);
  await speak(currentText, currentSpeed, settings.selectedVoice);
}

// Pause speech
async function pauseSpeech() {
  console.log('[Background] Pausing speech');
  isPlaying = false;
  await chrome.runtime.sendMessage({ action: 'pauseSpeech' });
  updateStatus('paused', 'Paused');
}

// Stop speech
async function stopSpeech() {
  console.log('[Background] Stopping speech');
  isPlaying = false;
  await chrome.runtime.sendMessage({ action: 'stopSpeech' }).catch(() => {
    // Offscreen might not be created yet
  });
  updateStatus('ready', 'Stopped');
}

// Set playback speed
async function setSpeed(speed) {
  currentSpeed = Math.max(0.25, Math.min(4.0, speed)); // Web Speech API supports 0.1 - 10

  // If currently playing, restart with new speed
  if (isPlaying && currentText) {
    const settings = await chrome.storage.sync.get(['selectedVoice']);
    await speak(currentText, currentSpeed, settings.selectedVoice);
  }

  updateStatus(isPlaying ? 'playing' : 'ready', isPlaying ? 'Reading...' : 'Ready');
}

// Update status and notify popup/content script
function updateStatus(status, message) {
  chrome.runtime.sendMessage({
    action: 'statusUpdate',
    status,
    message,
    isPlaying,
    currentSpeed
  }).catch(() => {
    // Popup might not be open, ignore error
  });

  // Update badge
  if (status === 'playing') {
    chrome.action.setBadgeText({ text: '●' });
    chrome.action.setBadgeBackgroundColor({ color: '#4CAF50' });
  } else if (status === 'loading') {
    chrome.action.setBadgeText({ text: '...' });
    chrome.action.setBadgeBackgroundColor({ color: '#FF9800' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}
