// Settings Script for Read 4 Me Extension

// DOM Elements
const voiceSelect = document.getElementById('voiceSelect');
const defaultSpeedSlider = document.getElementById('defaultSpeed');
const defaultSpeedValue = document.getElementById('defaultSpeedValue');
const autoPlayCheckbox = document.getElementById('autoPlay');
const saveBtn = document.getElementById('saveBtn');
const statusMessage = document.getElementById('statusMessage');

let availableVoices = [];

// Initialize settings page
document.addEventListener('DOMContentLoaded', () => {
  loadVoices();
  loadSettings();
  setupEventListeners();
});

// Load available voices
async function loadVoices() {
  try {
    // Request voices from offscreen document
    const response = await chrome.runtime.sendMessage({ action: 'getVoices' });

    if (response && response.voices) {
      availableVoices = response.voices;
      populateVoiceSelect(availableVoices);
    }
  } catch (error) {
    console.error('Failed to load voices:', error);
    showStatus('error', 'Could not load available voices');
  }
}

// Populate voice selection dropdown
function populateVoiceSelect(voices) {
  // Clear existing options except the default
  voiceSelect.innerHTML = '<option value="">Default System Voice</option>';

  // Add available voices
  voices.forEach(voice => {
    const option = document.createElement('option');
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

// Load settings from storage
function loadSettings() {
  chrome.storage.sync.get(['selectedVoice', 'defaultSpeed', 'autoPlay'], (result) => {
    if (result.selectedVoice) {
      voiceSelect.value = result.selectedVoice;
    }
    if (result.defaultSpeed) {
      defaultSpeedSlider.value = result.defaultSpeed;
      defaultSpeedValue.textContent = `${result.defaultSpeed.toFixed(1)}x`;
    }
    if (result.autoPlay !== undefined) {
      autoPlayCheckbox.checked = result.autoPlay;
    }
  });
}

// Setup event listeners
function setupEventListeners() {
  // Default speed slider
  defaultSpeedSlider.addEventListener('input', (e) => {
    const speed = parseFloat(e.target.value);
    defaultSpeedValue.textContent = `${speed.toFixed(2)}x`;
  });

  // Save button
  saveBtn.addEventListener('click', saveSettings);
}

// Save settings
async function saveSettings() {
  const selectedVoice = voiceSelect.value;
  const defaultSpeed = parseFloat(defaultSpeedSlider.value);
  const autoPlay = autoPlayCheckbox.checked;

  try {
    await chrome.storage.sync.set({
      selectedVoice: selectedVoice,
      defaultSpeed: defaultSpeed,
      autoPlay: autoPlay
    });

    showStatus('success', 'Settings saved successfully!');

    // Clear status after 3 seconds
    setTimeout(() => {
      hideStatus();
    }, 3000);
  } catch (error) {
    showStatus('error', 'Failed to save settings: ' + error.message);
  }
}

// Show status message
function showStatus(type, message) {
  statusMessage.textContent = message;
  statusMessage.className = `status-message show ${type}`;
}

// Hide status message
function hideStatus() {
  statusMessage.className = 'status-message';
}

