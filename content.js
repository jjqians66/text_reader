// Content Script for Read 4 Me Extension
// Detects text selection and communicates with background script

let selectedText = '';
let selectionTimeout = null;

// Listen for text selection
document.addEventListener('mouseup', handleTextSelection);
document.addEventListener('keyup', handleTextSelection);

// Handle text selection
function handleTextSelection() {
  // Clear previous timeout
  if (selectionTimeout) {
    clearTimeout(selectionTimeout);
  }

  // Small delay to ensure selection is complete
  selectionTimeout = setTimeout(() => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (text.length > 0 && text !== selectedText) {
      selectedText = text;
      console.log('[ContentScript] Text selected, length:', selectedText.length);
      console.log('[ContentScript] First 100 chars:', selectedText.substring(0, 100));

      // Highlight selected text briefly
      highlightSelection(selection);

      // Note: Text is NOT auto-sent to background
      // User must click extension icon to trigger reading
    }
  }, 100);
}

// Highlight selected text briefly
function highlightSelection(selection) {
  if (selection.rangeCount === 0) return;

  const range = selection.getRangeAt(0);
  const highlight = document.createElement('span');
  highlight.style.backgroundColor = '#FFEB3B';
  highlight.style.transition = 'background-color 0.3s ease';
  
  try {
    range.surroundContents(highlight);
    
    // Remove highlight after animation
    setTimeout(() => {
      highlight.style.backgroundColor = 'transparent';
      setTimeout(() => {
        if (highlight.parentNode) {
          highlight.parentNode.replaceChild(
            document.createTextNode(highlight.textContent),
            highlight
          );
        }
      }, 300);
    }, 500);
  } catch (e) {
    // If surroundContents fails, try alternative method
    try {
      const contents = range.extractContents();
      highlight.appendChild(contents);
      range.insertNode(highlight);
      
      setTimeout(() => {
        highlight.style.backgroundColor = 'transparent';
        setTimeout(() => {
          if (highlight.parentNode) {
            const parent = highlight.parentNode;
            while (highlight.firstChild) {
              parent.insertBefore(highlight.firstChild, highlight);
            }
            parent.removeChild(highlight);
          }
        }, 300);
      }, 500);
    } catch (e2) {
      // If both methods fail, just skip highlighting
      console.warn('Could not highlight selection:', e2);
    }
  }
}

// Listen for messages from background script and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('[ContentScript] Message received:', request.action);

  if (request.action === 'statusUpdate') {
    // Could update UI indicators here if needed
    updateVisualIndicator(request.status);
  } else if (request.action === 'getSelectedText') {
    // Return currently selected text when popup requests it
    console.log('[ContentScript] Returning selected text, length:', selectedText.length);
    sendResponse({ text: selectedText });
  }
  return true;
});

// Update visual indicator based on status
function updateVisualIndicator(status) {
  // Remove existing indicator
  const existingIndicator = document.getElementById('read4me-indicator');
  if (existingIndicator) {
    existingIndicator.remove();
  }

  if (status === 'playing' || status === 'loading') {
    // Create floating indicator
    const indicator = document.createElement('div');
    indicator.id = 'read4me-indicator';
    indicator.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 10px 15px;
      border-radius: 25px;
      font-size: 14px;
      font-weight: bold;
      z-index: 999999;
      box-shadow: 0 4px 6px rgba(0,0,0,0.3);
      animation: pulse 2s infinite;
    `;
    indicator.textContent = status === 'loading' ? '⏳ Generating...' : '🔊 Reading...';
    
    // Add pulse animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(indicator);

    // Remove indicator when stopped
    if (status === 'playing') {
      setTimeout(() => {
        chrome.runtime.sendMessage({ action: 'getStatus' }, (response) => {
          if (response && !response.isPlaying && indicator.parentNode) {
            indicator.style.transition = 'opacity 0.5s';
            indicator.style.opacity = '0';
            setTimeout(() => indicator.remove(), 500);
          }
        });
      }, 1000);
    }
  }
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (selectionTimeout) {
    clearTimeout(selectionTimeout);
  }
});

