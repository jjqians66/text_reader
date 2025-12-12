# Quick Start Guide - Read 4 Me Extension

## Step 1: Get Your ElevenLabs API Key

1. Go to [https://elevenlabs.io](https://elevenlabs.io)
2. Sign up for a free account
3. Navigate to **Profile** → **API Key** section
4. Copy your API key (starts with something like `sk-...` or similar)

**Free Tier**: 10,000 characters per month

## Step 2: Create Extension Icons

You have two options:

### Option A: Use the Icon Generator
1. Open `create_icons.html` in your browser
2. Click "Download" for each icon size
3. Save them in the `icons/` folder as:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

### Option B: Create Your Own Icons
- Use any image editor
- Create 16x16, 48x48, and 128x128 pixel images
- Save as PNG files in the `icons/` folder
- Use a microphone or speaker icon design

**Note**: If you skip icons, Chrome will show a default puzzle piece icon. The extension will still work!

## Step 3: Load Extension in Chrome

1. Open Chrome
2. Navigate to `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top right)
4. Click **"Load unpacked"**
5. Select the `text_reader` folder
6. Extension should appear in your extensions list

## Step 4: Configure Extension

1. Click the **Read 4 Me** extension icon in Chrome toolbar
2. Click **"⚙ Settings"** button
3. Paste your **ElevenLabs API key**
4. Click **"🧪 Test API Key"** to verify it works
5. Adjust **Default Speed** if desired (1.0x is normal speed)
6. Toggle **Auto-play** on/off as preferred
7. Click **"💾 Save Settings"**

## Step 5: Use the Extension

1. **Select text** on any webpage
2. **Click the extension icon**
3. Text will start reading automatically (if auto-play is enabled)
4. Use the **speed slider** to adjust playback speed
5. Use **Play/Pause/Stop** buttons to control playback

## Testing

Try reading text in different languages:
- English: "Hello, this is a test"
- Spanish: "Hola, esto es una prueba"
- French: "Bonjour, ceci est un test"
- German: "Hallo, das ist ein Test"

## Troubleshooting

### Extension icon not showing
- Make sure icons are in the `icons/` folder
- Reload the extension in `chrome://extensions/`

### "API key not configured" error
- Go to Settings and add your API key
- Click "Test API Key" to verify

### Audio not playing
- Check internet connection
- Verify API key is valid
- Check Chrome console for errors (F12 → Console)

### "Rate limit exceeded"
- You've used your free tier limit (10K chars/month)
- Wait until next month or upgrade ElevenLabs plan

## File Structure

```
text_reader/
├── manifest.json          ✅ Created
├── background.js          ✅ Created
├── content.js             ✅ Created
├── popup.html            ✅ Created
├── popup.js              ✅ Created
├── popup.css             ✅ Created
├── settings.html         ✅ Created
├── settings.js           ✅ Created
├── settings.css          ✅ Created
├── icons/                ⚠️ Need to add icon files
│   ├── icon16.png       (create)
│   ├── icon48.png       (create)
│   └── icon128.png      (create)
├── README.md            ✅ Created
├── specs.md             ✅ Created
└── create_icons.html    ✅ Created (helper)
```

## Next Steps

1. ✅ Create icons (use `create_icons.html`)
2. ✅ Load extension in Chrome
3. ✅ Add API key in settings
4. ✅ Test on a webpage
5. ✅ Enjoy reading text with natural voices!

## Support

If you encounter issues:
1. Check Chrome extension console (right-click extension → Inspect popup)
2. Check background service worker console (`chrome://extensions/` → Service Worker)
3. Verify API key is correct
4. Check ElevenLabs API status

