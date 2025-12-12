// Popup Script for Read 4 Me Extension

// DOM Elements
const textPreview = document.getElementById('previewText');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const statusIndicator = document.getElementById('statusIndicator');
const statusText = document.getElementById('statusText');
const settingsBtn = document.getElementById('settingsBtn');
const playIcon = document.getElementById('playIcon');

// State
let currentStatus = 'ready';
let isPlaying = false;
let currentText = '';
let currentSpeed = 1.0;

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  await updateStatus();
  await getSelectedTextFromPage();
  setupEventListeners();
  setupMessageListener();
});

// Load settings from storage
async function loadSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(['defaultSpeed'], (result) => {
      if (result.defaultSpeed) {
        currentSpeed = result.defaultSpeed;
        speedSlider.value = currentSpeed;
        speedValue.textContent = `${currentSpeed.toFixed(1)}x`;
      }
      resolve();
    });
  });
}

// Get selected text from the active page when popup opens
async function getSelectedTextFromPage() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab || !tab.id) {
      statusText.textContent = 'Cannot access this page';
      return;
    }

    // Check if this is a chrome:// or other restricted page
    if (tab.url && (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://'))) {
      statusText.textContent = 'Cannot run on Chrome system pages';
      statusIndicator.className = 'status-indicator error';
      return;
    }

    // Send message to content script to get selected text
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getSelectedText' });

    if (response && response.text && response.text.length > 0) {
      currentText = response.text;
      console.log('[Popup] Selected text received, length:', currentText.length);

      // Send to background for reading
      console.log('[Popup] Sending readText message to background...');
      chrome.runtime.sendMessage({
        action: 'readText',
        text: currentText,
        speed: currentSpeed
      });

      updateUI();
    } else {
      // No text selected
      console.log('[Popup] No text selected on page');
      statusText.textContent = 'No text selected';
      statusIndicator.className = 'status-indicator ready';
    }
  } catch (error) {
    // Content script not injected - page needs reload
    console.log('Could not get selected text:', error);
    statusText.textContent = 'Please reload this page and try again';
    statusIndicator.className = 'status-indicator error';
    textPreview.textContent = 'Extension needs page reload to work';
  }
}

// Update status from background
async function updateStatus() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getStatus' }, (response) => {
      if (response) {
        isPlaying = response.isPlaying || false;
        currentText = response.currentText || '';
        currentSpeed = response.currentSpeed || 1.0;
        
        updateUI();
      }
      resolve();
    });
  });
}

// Setup event listeners
function setupEventListeners() {
  // Speed slider
  speedSlider.addEventListener('input', (e) => {
    currentSpeed = parseFloat(e.target.value);
    speedValue.textContent = `${currentSpeed.toFixed(1)}x`;
    
    // Save speed preference
    chrome.storage.sync.set({ defaultSpeed: currentSpeed });
    
    // Update speed in background if playing
    if (isPlaying) {
      chrome.runtime.sendMessage({
        action: 'setSpeed',
        speed: currentSpeed
      });
    }
  });

  // Play button
  playBtn.addEventListener('click', () => {
    console.log('[Popup] Play button clicked');
    console.log('[Popup] Current text:', currentText ? `${currentText.length} chars` : 'none');

    if (!currentText) {
      console.warn('[Popup] No text selected');
      statusText.textContent = 'No text selected. Select text on page first.';
      statusIndicator.className = 'status-indicator error';
      return;
    }

    console.log('[Popup] Sending play message to background...');
    chrome.runtime.sendMessage({ action: 'play' });
    updateUIState('playing');
  });

  // Pause button
  pauseBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'pause' });
    updateUIState('paused');
  });

  // Stop button
  stopBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'stop' });
    updateUIState('ready');
  });

  // Settings button
  settingsBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
}

// Setup message listener for status updates
function setupMessageListener() {
  chrome.runtime.onMessage.addListener((request) => {
    if (request.action === 'statusUpdate') {
      console.log('[Popup] Status update received:', request);
      currentStatus = request.status;
      isPlaying = request.isPlaying || false;
      currentSpeed = request.currentSpeed || currentSpeed;

      // Update status text with the message from background
      if (request.message) {
        statusText.textContent = request.message;
      }

      updateUI();
    }
  });
}

// Update UI based on current state
function updateUI() {
  // Update text preview
  if (currentText) {
    textPreview.textContent = currentText.length > 200 
      ? currentText.substring(0, 200) + '...' 
      : currentText;
    textPreview.classList.remove('empty');
  } else {
    textPreview.textContent = 'No text selected';
    textPreview.classList.add('empty');
  }

  // Update speed slider
  speedSlider.value = currentSpeed;
  speedValue.textContent = `${currentSpeed.toFixed(1)}x`;

  // Update status
  updateUIState(currentStatus);
}

// Update UI state
function updateUIState(status) {
  currentStatus = status;
  
  // Update status indicator and text
  statusIndicator.className = `status-indicator ${status}`;
  
  switch (status) {
    case 'ready':
      statusText.textContent = 'Ready';
      playBtn.disabled = !currentText;
      pauseBtn.disabled = true;
      stopBtn.disabled = true;
      playIcon.textContent = '▶';
      isPlaying = false;
      break;
      
    case 'loading':
      statusText.textContent = 'Generating audio...';
      playBtn.disabled = true;
      pauseBtn.disabled = true;
      stopBtn.disabled = true;
      isPlaying = false;
      break;
      
    case 'playing':
      statusText.textContent = 'Reading...';
      playBtn.disabled = true;
      pauseBtn.disabled = false;
      stopBtn.disabled = false;
      isPlaying = true;
      break;
      
    case 'paused':
      statusText.textContent = 'Paused';
      playBtn.disabled = false;
      pauseBtn.disabled = true;
      stopBtn.disabled = false;
      playIcon.textContent = '▶';
      isPlaying = false;
      break;
      
    case 'error':
      statusText.textContent = 'Error';
      playBtn.disabled = false;
      pauseBtn.disabled = true;
      stopBtn.disabled = true;
      isPlaying = false;
      break;
  }
}

