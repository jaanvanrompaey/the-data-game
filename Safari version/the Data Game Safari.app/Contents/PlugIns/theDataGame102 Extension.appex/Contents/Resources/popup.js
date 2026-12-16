// The Data Game — Popup Script
const PROFILE_FIELDS = ['gender', 'age', 'ethnicity', 'income'];

document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings(); // loads profile, computes dataWorth, and updates stats
  setupEventListeners();
});

// Display the saved balance (earned via "Get", reduced via "Pay")
async function updateStats() {
  try {
    const stats = await chrome.runtime.sendMessage({ type: 'GET_STATS' });

    document.getElementById('monthlyClicks').textContent = '$ ' + (stats.monthlyBalance || 0).toFixed(2);
    document.getElementById('totalClicks').textContent = '$ ' + (stats.totalBalance || 0).toFixed(2);

    updateBadges(stats.totalBalance || 0);
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
}

// Amount earned (total balance) required to unlock each badge
const BADGE_THRESHOLDS = {
  badge1: 5,
  badge2: 10,
  badge3: 15,
  badge4: 20,
  badge5: 25,
  badge6: 50,
  badge7: 75,
  badge8: 100,
  badge9: 150,
  badge10: 200
};

// Show a badge once the total earned balance reaches its threshold.
// Tooltip text is read from the badge slot's data-badge-text attribute.
function updateBadges(totalBalance) {
  Object.keys(BADGE_THRESHOLDS).forEach((id) => {
    const badge = document.getElementById(id);
    if (!badge) return;

    const unlocked = totalBalance >= BADGE_THRESHOLDS[id];
    badge.classList.toggle('badge-unlocked', unlocked);
    badge.classList.toggle('badge-locked', !unlocked);
  });

  document.querySelectorAll('.badge-slot').forEach((slot) => {
    // Only override the tooltip text if a non-empty override is provided,
    // otherwise keep the default text from the HTML.
    const text = (slot.dataset.badgeText || '').trim();
    const tooltip = slot.querySelector('.badge-tooltip');
    if (tooltip && text) tooltip.textContent = text;
  });
}

// Position a badge tooltip so it stays within the extension window.
// Anchors above the badge, clamped to the container edges, with the arrow
// tracking the badge center even when the box is shifted sideways.
function positionBadgeTooltip(slot) {
  const tooltip = slot.querySelector('.badge-tooltip');
  const badge = slot.querySelector('.badge');
  if (!tooltip || !badge || !tooltip.textContent.trim()) return;

  // Make the tooltip measurable (it's hidden via visibility, so it has layout)
  const container = document.querySelector('.container');
  if (!container) return;

  const containerRect = container.getBoundingClientRect();
  const slotRect = slot.getBoundingClientRect();
  const badgeRect = badge.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();

  const tooltipWidth = tooltipRect.width;
  const slotOffsetX = slotRect.left - containerRect.left;
  const badgeCenterX = badgeRect.left + badgeRect.width / 2 - containerRect.left;

  // Default: centered above the badge
  let left = badgeCenterX - tooltipWidth / 2;

  // Clamp to the container with a small margin so borders/text aren't clipped
  const margin = 4;
  const minLeft = margin;
  const maxLeft = containerRect.width - tooltipWidth - margin;
  left = Math.min(Math.max(left, minLeft), maxLeft);

  // Arrow should point at the badge center relative to the tooltip box
  const arrowX = badgeCenterX - left;
  // left is relative to the slot (the tooltip's offset parent)
  tooltip.style.left = (left - slotOffsetX) + 'px';
  tooltip.style.setProperty('--arrow-left', arrowX + 'px');
}

// Load saved profile settings into the dropdowns
async function loadSettings() {
  try {
    const settings = await chrome.storage.sync.get(PROFILE_FIELDS);

    PROFILE_FIELDS.forEach((id) => {
      const select = document.getElementById(id);
      if (settings[id] && [...select.options].some((o) => o.value === settings[id])) {
        select.value = settings[id];
      }
    });

    updateTotal();
  } catch (error) {
    console.error('Failed to load settings:', error);
    updateTotal();
  }
}

function getValue(id) {
  const raw = parseFloat(document.getElementById(id).value);
  return Number.isFinite(raw) ? raw : 0;
}

// Recompute the total worth and store it in chrome.storage.sync as a
// `dataWorth` constant, readable by the popup, background and content scripts.
async function updateTotal() {
  const values = {};
  PROFILE_FIELDS.forEach((id) => {
    values[id] = getValue(id);
    const valueEl = document.getElementById(id + '-value');
    if (valueEl) valueEl.textContent = '$ ' + values[id].toFixed(2);
  });

  const total = PROFILE_FIELDS.reduce((sum, id) => sum + values[id], 0);
  document.getElementById('totalWorth').textContent = '$ ' + total.toFixed(2);

  try {
    await chrome.storage.sync.set({ dataWorth: total });
  } catch (error) {
    console.error('Failed to save dataWorth:', error);
  }

  await updateStats();
}

// Save all profile fields to chrome.storage.sync
async function saveSettings() {
  try {
    const settings = {};
    PROFILE_FIELDS.forEach((id) => {
      settings[id] = document.getElementById(id).value;
    });
    await chrome.storage.sync.set(settings);
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

function setupEventListeners() {
  PROFILE_FIELDS.forEach((id) => {
    document.getElementById(id).addEventListener('change', async () => {
      await saveSettings();
      await updateTotal();
    });
  });

  // Position each badge tooltip on hover so it stays inside the window
  document.querySelectorAll('.badge-slot').forEach((slot) => {
    slot.addEventListener('mouseenter', () => positionBadgeTooltip(slot));
  });
}
