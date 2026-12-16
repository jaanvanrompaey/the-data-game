# The Data Game

**Understand the value of your data.**

The Data Game is a Chrome extension that turns everyday cookie banners into a simple game. It detects consent banners on websites and relabels the buttons to show you the estimated monetary value of your data:

- **Reject / "Necessary only"** → **Get $X** — you keep the value your data would have been sold for
- **Accept all** → **Pay $X** — you "pay" that value in data

Every time you make a choice, your personal balance is updated. Over time you can see how much you've "saved" by declining to hand your data over to advertisers.

**Current version: 1.0.2**

---

**Links:**
- **GitHub Repository**: [https://github.com/jaanvanrompaey/the-data-game/](https://github.com/jaanvanrompaey/the-data-game/)
- **Report Issues**: [https://github.com/jaanvanrompaey/the-data-game/issues](https://github.com/jaanvanrompaey/the-data-game/issues)
- **Email**: [info@jaanvanrompaey.be](mailto:info@jaanvanrompaey.be)

---

## Features

- **Data Worth Calculator** — On first run you set a few profile values (age, gender, ethnicity, income) to estimate the value of your data.
- **Live Relabeling** — Consent banners show **Get €X** / **Pay €X** instead of generic "accept/reject" buttons.
- **Personal Balance** — A running tally of "Saved this month" and "Total saved," updated every time you make a choice.
- **Instant Feedback** — A badge (✓ for "Get", ✕ for "Pay") briefly appears on the page when you click.
- **Multilingual** — Detects consent buttons in 20+ languages.
- **100% Local** — No analytics, no external servers, no data leaves your device.

## Installation

### From Source (Developer Mode)

**Chrome or Opera version:**

1. **Download the Extension**
   ```bash
   git clone https://github.com/jaanvanrompaey/the-data-game.git
   cd the-data-game
   ```

2. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the project folder (the one containing `manifest.json`)

3. **Complete Setup**
   - The onboarding page opens automatically
   - Choose your profile values to set your data worth
   - You're all set!


**Safari version:**

1. **Download the Extension**
   ```bash
   git clone https://github.com/jaanvanrompaey/the-data-game.git
   cd the-data-game
   ```

2. **Open Application**
   - Go to the Data Game application
   - Option-Click the application, then click "Open"
   - Go to System Settings, Privacy and Security, scroll down and click "Open Anyways"

3. **Complete Setup**
   - The onboarding page opens automatically
   - Choose your profile values to set your data worth
   - You're all set!

### From Chrome Web Store

1. Visit **The Data Game** page on Chrome Web Store
2. Click "Add to Chrome"
3. Confirm the installation
4. Complete the one-time setup

## How It Works

1. On first install, the onboarding page asks for a few profile values and computes your **Data Worth** (an estimate).
2. As you browse, the extension watches for cookie/consent banners — including ones inside consent-manager iframes and Shadow DOM.
3. When a banner appears, the **reject** button is relabeled **Get €X** and the **accept** button **Pay €X**.
4. When *you* click one, your balance is updated:
   - **Get** (reject / necessary only) → adds your data worth to your balance.
   - **Pay** (accept all) → subtracts your data worth from your balance.
5. Check "Saved this month" and "Total saved" anytime from the toolbar popup.

## Technical Details

### Architecture
- **Manifest V3**: Latest Chrome extension architecture
- **Content Script**: Runs on all pages (all frames) to detect and relabel consent buttons
- **Background Service Worker**: Tracks your balance, sets the feedback badge, and schedules the monthly reset
- **Filter Lists** (`filters.json`): CSS selectors for known consent banners across popular CMPs

### How It Works
1. **Detection**: The content script monitors known banner containers and uses consent-related text as a fallback
2. **Identification**: Matches buttons using filter selectors and common localized labels, retrying as banners render or update
3. **Relabeling**: The reject button becomes **Get €X** and the accept button **Pay €X**
4. **Choice**: When you click, your balance is updated (Get adds, Pay subtracts)
5. **Feedback**: A ✓ (Get) or ✕ (Pay) badge briefly appears on the page

### Iframe & Shadow DOM Support
Many consent banners render inside cross-origin consent-manager iframes or Shadow DOM. The script detects known CMP hosts (Sourcepoint, OneTrust, Cookiebot, Didomi, Quantcast, TrustArc, Usercentrics, Funding Choices, iubenda, Osano, Termly, and more) and works inside them.

## Contributing

We need your help to make the extension better!

### Report Undetected Banners
Found a consent banner that isn't detected? Please open an issue on GitHub with:

1. The website URL
2. A screenshot if possible
3. Your browser and extension version

### Update Filter Lists
Know CSS? Help us maintain the filter lists:

1. Fork the repository
2. Edit `filters.json`
3. Add new selectors for consent banner buttons
4. Submit a pull request

### Spread the Word
The best way to contribute is to tell your friends and help more people understand what their data is worth!

## Statistics

- **Saved this month** — your balance change this calendar month (resets each month)
- **Total saved** — your lifetime balance
- **Total Worth** — your current estimated data value

> **Disclaimer:** The data-worth figures are a rough average/estimation derived from US & UK national representation surveys (YouGov). They are for educational purposes and are not a real-world price.

## ⚙️ Settings

You can adjust your profile values — and therefore your data worth — at any time from the extension popup.

## Permissions

| Permission | Why it's needed |
|---|---|
| `storage` | Save your profile, data worth, and balance locally (and optionally across your own devices via `sync`). |
| `alarms` | Schedule the daily check that rolls the monthly balance over at the start of each month. |

> The content script runs on all sites (declared in the manifest) so it can find consent banners anywhere. It does not require broad `host_permissions`.

## Privacy

The Data Game respects your privacy:
- No data collection
- No analytics
- No external servers
- All processing happens locally
- Open source — verify the code yourself

Your profile values, balance, and statistics are stored only on your device using Chrome's local/sync storage.

## Known Issues

### The "Hydra" Problem
Cookie banners change constantly — new designs appear daily. Some may not be detected yet. If you find one, please report it!

### Delayed Banners
Some sites load banners after a delay, so there may be a brief moment before they are relabeled.

### False Positives
Rarely, a non-consent button might be relabeled. Detection is context-aware to minimize this, but please report any you find so we can improve it.


## Changelog

No changes yet, this is the first public release.

## License

MIT License - See LICENSE file for details

## Acknowledgments

- Inspired by privacy-focused browser extensions like uBlock Origin
- Built with love for a more private web
- Thanks to all contributors and banner reporters!

## Support

- **GitHub Repository**: [https://github.com/jaanvanrompaey/the-data-game/](https://github.com/jaanvanrompaey/the-data-game/)
- **Report Issues**: [https://github.com/jaanvanrompaey/the-data-game/issues](https://github.com/jaanvanrompaey/the-data-game/issues)
- **Email**: [info@janvanrompaey.be](mailto:info@janvanrompaey.be)

---

## Credits 
- A huge HUGE thanks to Gunjan Jaswal (https://github.com/gunjanjaswal/) for the source code JustSayNo! Support them by buying them a coffee! https://ko-fi.com/gunjanjaswal
