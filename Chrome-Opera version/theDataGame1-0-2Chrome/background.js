

// FIRST TIME SETUP 
chrome.runtime.onInstalled.addListener(async (details) => { 
  if (details.reason === 'install') {
    console.log('[the Data Game] Extension installed!');
    
    // Open onboarding page
    chrome.tabs.create({
      url: chrome.runtime.getURL('onboarding.html')
    });
    
    // Initialize storage
    await chrome.storage.sync.set({
      userPreference: 'reject',
      aggressiveMode: false
    });
    
    await chrome.storage.local.set({
      totalClicks: 0,
      clicksThisMonth: 0,
      totalBalance: 0,
      monthlyBalance: 0,
      reportedBanners: [],
      installDate: new Date().toISOString()
    });
  } else if (details.reason === 'update') {
    console.log('[the Data Game] Extension updated to version', chrome.runtime.getManifest().version);
  }
});



// Handle messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'BANNER_CHOICE') {
    handleBannerChoice(message, sender.tab);
  } else if (message.type === 'BANNER_REJECTED') {
    // Legacy message — still supported for compatibility
    handleBannerChoice({ ...message, choice: 'reject' }, sender.tab);
  } else if (message.type === 'GET_STATS') {
    getStats().then(sendResponse);
    return true; // Keep channel open for async response
  }
});




// HANDLE THE INPUT OF THE USERS CLICK ON ACCEPT OR REJECT
async function handleBannerChoice(message, tab) {
  console.log('[the Data Game] Banner choice:', message.choice, 'on:', message.url, 'at', new Date(message.timestamp).toISOString());

  // MAKE SUCCESS BADGE FOR CORNER OF ICON
  try {
    const choice = message.choice || 'reject';
    const badgeText = choice === 'accept' ? '✕' : '✓';
    const badgeColor = choice === 'accept' ? '#ef4444' : '#10b981';

    await chrome.action.setBadgeText({
      text: badgeText,
      tabId: tab?.id
    });

    await chrome.action.setBadgeBackgroundColor({
      color: badgeColor,
      tabId: tab?.id
    });

    // Clear badge after 3 seconds
    setTimeout(() => {
      chrome.action.setBadgeText({ text: '', tabId: tab?.id });
    }, 3000);
  } catch (error) {
    console.error('[the Data Game] Error handling banner choice:', error);
  }
}

// GET STATS FROM STORAGE (LOCAL AND SYNC) AND RETURN AS OBJECT
async function getStats() {
  try {
    const local = await chrome.storage.local.get([
      'totalClicks',
      'clicksThisMonth',
      'totalBalance',
      'monthlyBalance',
      'lastClick',
      'installDate',
      'reportedBanners'
    ]);
    
    const sync = await chrome.storage.sync.get([
      'userPreference',
      'aggressiveMode',
      'showNotifications'
    ]);
    
    return {
      ...local,
      ...sync
    };
  } catch (error) {
    console.error('[the Data Game] Error getting stats:', error);
    return {};
  }
}

// RESET THE MONTHLY COUNTER
async function resetMonthlyStats() {
  try {
    await chrome.storage.local.set({
      clicksThisMonth: 0
    });
    console.log('[the Data Game] Monthly stats reset');
  } catch (error) {
    console.error('[the Data Game] Error resetting monthly stats:', error);
  }
}

// CHECK DATE FOR RESET
async function checkMonthlyReset() {
  try {
    const result = await chrome.storage.local.get(['lastResetDate']);
    const lastReset = result.lastResetDate ? new Date(result.lastResetDate) : new Date(0);
    const now = new Date();
    
    // Reset if it's a new month
    if (lastReset.getMonth() !== now.getMonth() || lastReset.getFullYear() !== now.getFullYear()) {
      await resetMonthlyStats();
      await chrome.storage.local.set({
        lastResetDate: now.toISOString()
      });
    }
  } catch (error) {
    console.error('[the Data Game] Error checking monthly reset:', error);
  }
}

// RUNS MONTHLY RESET FUNCTION ON STARTUP
checkMonthlyReset();
chrome.alarms.create('monthlyReset', { periodInMinutes: 1440 }); // Check daily

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'monthlyReset') {
    checkMonthlyReset();
  }
});

console.log('[the Data Game] Background service worker initialized');
