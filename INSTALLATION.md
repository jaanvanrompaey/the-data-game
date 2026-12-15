# Installation Guide

This guide walks you through installing **The Data Game** Chrome extension.

## Method 1: Load Unpacked (Developer Mode)

### Step 1: Download the Extension

**Option A: Download ZIP**
1. Go to the GitHub repository
2. Click the green "Code" button
3. Select "Download ZIP"
4. Extract the ZIP file to a location you'll remember (e.g., `Documents/the Data Game`)

**Option B: Clone with Git**
```bash
git clone https://github.com/jaanvanrompaey/the-data-game.git
cd the-data-game
```

### Step 2: Load in Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in the address bar, OR
   - Click the three dots menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to the project folder (the one containing `manifest.json`)
   - Select the folder and click "Select Folder"

4. **Verify Installation**
   - You should see the **The Data Game** extension card appear
   - The extension icon should appear in your toolbar
   - If you don't see the icon, click the puzzle piece icon and pin it

### Step 3: Complete Setup

1. The onboarding page will open automatically
2. Choose your profile values (age, gender, ethnicity, income) to set your **Data Worth**

That's it! The Data Game is now tracking the value of your data.

## Method 2: Chrome Web Store

1. Visit **The Data Game** page on Chrome Web Store
2. Click "Add to Chrome"
3. Confirm the installation
4. Complete the one-time setup

## Verification

To verify The Data Game is working:

1. **Visit a website with a cookie banner**
   - Try: bbc.com, theguardian.com, or any news website

2. **Watch for relabeling**
   - The banner buttons should show **Get €X** / **Pay €X** (using your estimated data worth)
   - When you click one, a ✓ (Get) or ✕ (Pay) badge briefly appears

3. **Check your stats**
   - Click the extension icon
   - Your "Saved this month" / "Total saved" balance should update

## Troubleshooting

### Extension Won't Load

**Problem**: Error when loading unpacked extension

**Solutions**:
- Make sure you selected the correct folder (the one containing `manifest.json`)
- Check that all required files are present
- Verify the `manifest.json` file is valid JSON
- Make sure you have the icon files in the `icons` folder

### Extension Not Working on Websites

**Problem**: Consent banners aren't being relabeled

**Solutions**:
- Reload the webpage after installing the extension
- Check the browser console (F12) for any error messages
- Some banners may not be supported yet — please report them on GitHub
- Make sure the extension is enabled for the site

### Onboarding Page Doesn't Open

**Problem**: Setup page doesn't appear after installation

**Solutions**:
- You can always re-run it: navigate to `chrome-extension://[extension-id]/onboarding.html`
- Or adjust your data worth from the extension popup

## Updating the Extension

### Manual Updates (Developer Mode)

1. **Pull latest changes** (if using Git)
   ```bash
   cd the-data-game
   git pull origin main
   ```

2. **Reload the extension**
   - Go to `chrome://extensions/`
   - Find **The Data Game**
   - Click the refresh icon

### Automatic Updates (Chrome Web Store)

If downloaded through the Chrome Web Store, the updates will be automatic.

## Uninstalling

If you need to uninstall The Data Game:

1. Go to `chrome://extensions/`
2. Find **The Data Game**
3. Click "Remove"
4. Confirm removal

Your statistics and settings will be deleted.

## Permissions Explained

The Data Game requests these permissions:

- **storage**: To save your profile, data worth, and balance locally (and optionally across your own devices via `sync`)
- **alarms**: To schedule the daily check that rolls the monthly balance over at the start of each month

The content script runs on all websites (declared in the manifest) so it can find consent banners anywhere. It does not require broad `host_permissions`.

**Privacy Note**: The Data Game does NOT:
- Collect your browsing history
- Send data to external servers
- Track your activity
- Access your personal information

All processing happens locally on your device.

## Getting Help

If you encounter issues:

1. **Check the FAQ** in README.md
2. **GitHub Repository**: https://github.com/jaanvanrompaey/the-data-game/
3. **Report Issues**: https://github.com/jaanvanrompaey/the-data-game/issues
4. **Email Support**: info@jaanvanrompaey.be

When reporting issues, include:
- Your Chrome version
- Extension version
- Steps to reproduce the problem
- Any error messages from the console

## Next Steps

After installation:

- Browse normally - The Data Game works automatically
- Check your balance regularly
- Report undetected banners to help improve the extension
- Tell your friends about The Data Game!

---

**Need more help?** Open an issue on GitHub or check the documentation.
