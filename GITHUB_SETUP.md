# GitHub Setup Guide for Text Reader Extension

This guide will help you push your Text Reader Chrome extension to GitHub so your friend can clone and use it.

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in:
   - **Repository name**: `text_reader` (or your preferred name)
   - **Description**: "Chrome extension for text-to-speech using Web Speech API (free, no API keys required)"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have files)
4. Click **"Create repository"**
5. Copy the repository URL (e.g., `https://github.com/yourusername/text_reader.git`)

## Step 2: Initialize Git Repository

Open your terminal and navigate to the project:

```bash
cd /Users/jj/projects/test/text_reader
```

Initialize git (if not already done):

```bash
git init
```

## Step 3: Configure Git (if needed)

If you haven't configured git globally:

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Step 4: Add Files to Git

Check what files will be added:

```bash
git status
```

Add all files (the `.gitignore` will automatically exclude unnecessary files):

```bash
git add .
```

Verify what will be committed:

```bash
git status
```

You should see files like:
- `manifest.json`
- `background.js`
- `content.js`
- `popup.html`, `popup.js`, `popup.css`
- `settings.html`, `settings.js`, `settings.css`
- `offscreen.html`, `offscreen.js`
- `icons/` folder with icon files
- `README.md`
- `.gitignore`

**Important**: `.DS_Store` and development files should NOT be included (they're in `.gitignore`)

## Step 5: Create Initial Commit

```bash
git commit -m "Initial commit: Read 4 Me Chrome Extension"
```

## Step 6: Connect to GitHub Repository

Add your GitHub repository as remote:

```bash
git remote add origin https://github.com/yourusername/text_reader.git
```

Replace `yourusername` and `text_reader` with your actual GitHub username and repository name.

Verify remote was added:

```bash
git remote -v
```

## Step 7: Push to GitHub

```bash
# Set main branch (if not already)
git branch -M main

# Push to GitHub
git push -u origin main
```

**If prompted for credentials:**
- Use a **Personal Access Token** (not your password)
- Create one at: https://github.com/settings/tokens
- Select scopes: `repo` (full control of private repositories)
- Copy the token and use it as your password when prompted

## Step 8: Verify Upload

1. Go to your GitHub repository page
2. You should see all your files
3. The README.md should display nicely

## Quick Command Summary

```bash
# Navigate to project
cd /Users/jj/projects/test/text_reader

# Initialize git (if needed)
git init

# Add all files
git add .

# Create commit
git commit -m "Initial commit: Read 4 Me Chrome Extension"

# Add remote (replace with your GitHub URL)
git remote add origin https://github.com/yourusername/text_reader.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Troubleshooting

### If you get "remote origin already exists"

```bash
git remote remove origin
git remote add origin https://github.com/yourusername/text_reader.git
```

### If you get authentication errors

- Use a **Personal Access Token** instead of password
- Create token at: https://github.com/settings/tokens
- Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### If repository doesn't exist

- Make sure you created the repository on GitHub first
- Check the repository URL is correct

### If you need to update later

```bash
git add .
git commit -m "Update description"
git push
```

## For Your Friend: How to Clone and Use

Share these instructions with your friend:

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/text_reader.git
cd text_reader

# 2. Load extension in Chrome
# - Open chrome://extensions/
# - Enable Developer mode
# - Click "Load unpacked"
# - Select the text_reader folder

# 3. Configure extension (optional)
# - Click extension icon
# - Go to Settings
# - Choose your preferred voice
# - Adjust speed and auto-play settings
# - Save settings

# 5. Use it!
# - Select text on any webpage
# - Click extension icon
# - Enjoy listening!
```

## Security Checklist

Before pushing, make sure:
- ✅ `.DS_Store` is in `.gitignore` (macOS system files)
- ✅ No API keys hardcoded in files
- ✅ `.gitignore` is included
- ✅ Only necessary files are committed

---

**Done!** Your friend can now clone the repository and use the extension! 🚀
