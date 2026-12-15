document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();

  ['gender', 'age', 'ethnicity', 'income'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      updateTotal();
      saveSettings();
    });
  });
});

let dataWorth = 0;
const FIELDS = ['gender', 'age', 'ethnicity', 'income'];

function getValue(id) {
  const raw = parseFloat(document.getElementById(id).value);
  return Number.isFinite(raw) ? raw : 0;
}

async function updateTotal() {
  const values = {};
  FIELDS.forEach((id) => {
    values[id] = getValue(id);
    const valueEl = document.getElementById(id + '-value');
    if (valueEl) valueEl.textContent = '$ ' + values[id].toFixed(2);
  });

  const total = FIELDS.reduce((sum, id) => sum + values[id], 0);
  dataWorth = total;
  const totalEl = document.getElementById('monthlyClicks');
  if (totalEl) totalEl.textContent = '$ ' + total.toFixed(2);
  console.log('Data Worth:', total);

  try {
    await chrome.storage.sync.set({ dataWorth: total });
  } catch (error) {
    console.error('Failed to save dataWorth:', error);
  }
}

async function saveSettings() {
  try {
    const settings = {};
    FIELDS.forEach((id) => {
      settings[id] = document.getElementById(id).value;
    });
    await chrome.storage.sync.set(settings);
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

async function loadSettings() {
  try {
    const settings = await chrome.storage.sync.get(FIELDS);

    FIELDS.forEach((id) => {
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


