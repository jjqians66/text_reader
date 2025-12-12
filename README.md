# Read 4 Me - Chrome Extension

A Chrome extension that converts selected text to natural-sounding speech using the browser's built-in Web Speech API. **Completely free - no API keys required!**

## Features

- 🎤 **Natural Voice**: Uses your browser's built-in text-to-speech voices
- 🌍 **Multi-language Support**: Supports all languages available in your browser
- ⚡ **Speed Control**: Adjustable playback speed from 0.5x to 2.0x
- 🎛️ **Easy Controls**: Simple play, pause, and stop controls
- 🔒 **Privacy-First**: All processing happens locally in your browser
- 💰 **100% Free**: No API keys, no subscriptions, no limits
- 🎨 **Clean UI**: Modern, intuitive interface

## Quick Start

### 1. Clone or Download

```bash
git clone https://github.com/lucky-jjq/text_reader.git
cd text_reader
```

### 2. Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top right)
3. Click **"Load unpacked"**
4. Select the `text_reader` folder
5. Extension should appear in your extensions list

### 3. Configure Extension (Optional)

1. Click the **Read 4 Me** extension icon in Chrome toolbar
2. Click **"⚙ Settings"** button
3. Choose your preferred voice from available system voices
4. Adjust **Default Speed** if desired (1.0x is normal speed)
5. Toggle **Auto-play** on/off as preferred
6. Click **"💾 Save Settings"**

### 4. Use the Extension

1. **Select text** on any webpage
2. **Click the extension icon**
3. Text will start reading automatically (if auto-play is enabled)
4. Use the **speed slider** to adjust playback speed
5. Use **Play/Pause/Stop** buttons to control playback

## Installation

### For End Users

1. **Download/Clone** this repository
2. **Load Extension in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the extension folder

3. **Configure Extension** (Optional):
   - Click the extension icon in Chrome toolbar
   - Click "⚙ Settings"
   - Choose your preferred voice
   - Adjust default speed and auto-play settings
   - Click "Save Settings"

4. **Use Extension**:
   - Select any text on a webpage
   - Click the extension icon
   - Text will start reading automatically (if auto-play is enabled)
   - Use speed slider and controls to manage playback

## Usage

### Reading Selected Text

1. **Select text** on any webpage
2. **Click extension icon** in Chrome toolbar
3. Text automatically starts reading (if auto-play enabled)
4. Use **speed slider** to adjust playback speed
5. Use **Play/Pause/Stop** buttons to control playback

### Manual Text Input

1. Click extension icon
2. If no text is selected, you'll see "No text selected"
3. Select text on the page, then click extension icon again

## Settings

Access settings by clicking the extension icon → "⚙ Settings"

### Available Settings:

- **Voice Selection**: Choose from your system's available voices
- **Default Speed**: Default playback speed (0.5x - 2.0x)
- **Auto-play**: Automatically start reading when text is selected

## How It Works

This extension uses the **Web Speech API**, which is built into modern browsers:
- ✅ **Free**: No API keys or subscriptions needed
- ✅ **Private**: All processing happens locally in your browser
- ✅ **Offline**: Works without internet connection
- ✅ **Multi-language**: Supports all languages available in your browser

### Voice Availability

Available voices depend on your operating system:
- **Windows**: Microsoft voices (varies by Windows version)
- **macOS**: Apple voices (includes many languages)
- **Linux**: System voices (may need to install speech synthesis packages)
- **Chrome OS**: Google voices

## Troubleshooting

### "No text selected"
- Select text on the webpage first
- Then click the extension icon

### Audio not playing
- Check your system volume
- Verify your browser supports Web Speech API (Chrome 33+)
- Try selecting different text

### No voices available
- **Windows**: Install additional voices from Settings → Time & Language → Speech
- **macOS**: Voices are pre-installed, check System Preferences → Accessibility → Spoken Content
- **Linux**: Install speech synthesis packages (e.g., `espeak` or `festival`)

### Extension icon not showing
- Make sure icons are in the `icons/` folder
- Reload the extension in `chrome://extensions/`

### Voice quality issues
- Try different voices in Settings
- Voice quality depends on your system's installed voices
- Some voices may sound more natural than others

## Development

### Project Structure

```
text_reader/
├── manifest.json          # Extension manifest (v3)
├── background.js          # Background service worker
├── content.js             # Content script
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── settings.html         # Settings page
├── settings.js           # Settings logic
├── settings.css          # Settings styles
├── offscreen.html        # Offscreen document for audio
├── offscreen.js          # Offscreen script (Web Speech API)
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

### Loading Extension for Development

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the extension folder
5. Make changes and reload extension

### Testing

1. Test on various websites
2. Test with different languages
3. Test speed variations
4. Test with different voices
5. Test error scenarios (no text selected, etc.)

## Technical Details

### Chrome Extension Manifest V3
- Uses service worker for background tasks
- Content script injected into all pages
- Offscreen document for audio playback (required for Web Speech API)
- Secure storage for user preferences

### Web Speech API
- Uses `speechSynthesis` API built into browsers
- Supports multiple voices per language
- Adjustable rate (speed), pitch, and volume
- Works offline (no internet required)

### Browser Compatibility
- Chrome/Chromium browsers (Chrome 33+)
- Manifest V3 compatible
- Requires Chrome 88+ for offscreen documents

## Supported Languages

The extension supports all languages available in your browser's Web Speech API. Common languages include:
- English (multiple accents)
- Spanish, French, German, Italian, Portuguese
- Chinese, Japanese, Korean
- Hindi, Arabic, Russian
- And many more!

Available voices depend on your operating system and installed language packs.

## Privacy & Security

- ✅ **No data collection**: Nothing is sent to external servers
- ✅ **No API keys**: Uses browser's built-in functionality
- ✅ **Local processing**: All text-to-speech happens in your browser
- ✅ **No tracking**: No analytics or user tracking
- ✅ **Open source**: Code is transparent and auditable

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Chrome extension console for errors
   - Right-click extension icon → Inspect popup
   - Go to `chrome://extensions/` → Click "Service Worker" for background logs
3. Verify your browser supports Web Speech API
4. Check your system's voice availability

## Future Enhancements

- Text highlighting during playback
- Reading history
- Export audio files
- Custom voice settings (pitch, volume)
- Batch reading
- Reading queue management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Enjoy listening to text with natural voices - completely free!** 🎧
