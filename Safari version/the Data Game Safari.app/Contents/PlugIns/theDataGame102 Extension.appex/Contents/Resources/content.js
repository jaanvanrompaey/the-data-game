if(typeof document!=="undefined"){if((document.__c2sRanContentScripts=document.__c2sRanContentScripts||{})["content.js"])throw new Error("Safari evaluated this content script again in the same document; the repeat is skipped");document.__c2sRanContentScripts["content.js"]=1;setTimeout(function(){try{delete document.__c2sRanContentScripts["content.js"]}catch(e){}},0);}// The Data Game Content Script - Detects cookie banners, relabels buttons and logs the user's choice
(function() {
  'use strict';

  let dataWorth = 0;
  const REJECT_BUTTON_LABEL = () => `Get $${dataWorth.toFixed(2)}`;
  const ACCEPT_BUTTON_LABEL = () => `Pay $${dataWorth.toFixed(2)}`;

  let filters = null;
  let userPreference = 'reject'; // 'reject' or 'necessary'
  const observedButtons = new WeakSet();
  const buttonSelector = 'button, a, [role="button"], input[type="button"], input[type="submit"]';
  const rejectLabels = [
    'reject all', 'reject', 'decline all', 'decline', 'deny all', 'deny',
    'save preferences', 'save my preferences',
    'no thanks', 'necessary only', 'essential only', 'i decline',
    'continue without accepting', 'do not accept', 'refuse all', 'refuse',
    'do not consent', 'object to all', 'opt out', 'opt-out',
    'confirm choices', 'confirm selection', 'disagree and close', 'disagree',
    'alle ablehnen', 'nur notwendige', 'tout refuser', 'tout rejeter',
    'refuser', 'rechazar todas', 'rechazar', 'rifiuta tutti', 'rifiuta',
    'alles weigeren', 'odrzuć wszystkie', 'odrzuć', 'voorkeuren opslaan', 'alleen functioneel', 'functional only', 'alleen noodzakelijke', 'alleen noodzakelijk',
    // Dutch 
    'weigeren', 'weigeren alle', 'alleen noodzakelijke', 'alleen essentiële',
    // German
    'ablehnen', 'ablehnen alle', 'ablehnung', 'nur notwendige cookies', 'einstellungen ablehnen',
    // French
    'rejeter', 'rejeter tout', 'refuser tout', 'refuser', 'seulement les nécessaires', 'indispensables uniquement',
    // Spanish
    'rechazar todo', 'rechazar todas las cookies', 'solo necesarias', 'solo esenciales', 'no aceptar',
    // Italian 
    'rifiuta tutto', 'rifiuta tutte', 'rifiuta e chiudi', 'solo essenziali', 'solo necessari',
    // Polish 
    'odrzuć wszystkie ciasteczka', 'odrzuć i zamknij', 'odrzuć', 'tylko niezbędne', 'tylko konieczne',
    // Czech 
    'odmítnout vše', 'odmítnout', 'odmítnout a zavřít', 'jen nezbytné', 'pouze nezbytné',
    // Slovak 
    'odmietnuť všetko', 'odmietnuť', 'odmietnuť a uzavrieť', 'len nevyhnutné',
    // Hungarian 
    'mindet elutasít', 'elutasít', 'elutasítom', 'csak az alapvető', 'szükségesek csak',
    // Romanian 
    'refuză tot', 'refuză', 'refuz și închide', 'doar esențiale', 'doar necesare',
    // Portuguese 
    'rejeitar tudo', 'rejeitar', 'rejeitar e fechar', 'apenas necessários', 'apenas essenciais',
    // Turkish 
    'hepsini reddet', 'reddet', 'reddet ve kapat', 'yalnızca zorunlu',
    // Greek 
    'απόρριψη όλων', 'απόρριψη', 'απόρριψη και κλείσιμο',
    // Russian 
    'отклонить все', 'отклонить', 'отклонить и закрыть', 'только необходимые',
    // Japanese 
    'すべて拒否', '拒否', '拒否して閉じる',
    // Korean (
    '모두 거부', '거부', '거부하고 닫기',
    // Chinese 
    '拒绝全部', '拒绝', '拒绝并关闭', '仅必要',
    // Arabic 
    'رفض الكل', 'رفض', 'رفض وإغلاق',
    // Hindi 
    'सभी से इनकार करें', 'इनकार करें', 'इनकार और बंद करें'
  ];

  const acceptLabels = [
    'accept all', 'accept', 'allow all', 'allow', 'i agree', 'i accept',
    'yes, i agree', 'consent', 'agree and close', 'got it', 'ok', 'okay',
    'alle akzeptieren', 'tout accepter', 'accepter',
    'aceptar todas', 'aceptar', 'accetta tutti', 'accetta',
    'alles accepteren', 'akzeptieren', 'zgadzam się', 'alle cookies', 'standaardinstellingen gebruiken',
    // Dutch 
    'accepteren', 'accepteren alles', 'toestemming geven', 'toestemming',
    // French 
    'tout accepter', 'accepter tout', 'accepter', 'tout accepter et fermer',
    // Spanish 
    'aceptar todo', 'aceptar todas las cookies', 'acepto', 'aceptar y cerrar',
    // Italian 
    'accetta tutto', 'accetta tutte', 'accetta e chiudi',
    // Polish
    'zgadzam się na wszystkie', 'zgadzam się na wszystkie ciasteczka',
    // Czech 
    'přijmout vše', 'přijmout', 'souhlasím se všemi', 'přijmout a zavřít',
    // Hungarian 
    'mindet elfogad', 'elfogad', 'elfogadom', 'elfogadás',
    // Romanian 
    'acceptă tot', 'accept', 'accept și închide',
    // Portuguese 
    'aceitar tudo', 'aceitar', 'aceitar e fechar', 'aceito',
    // Turkish 
    'hepsini kabul et', 'kabul et', 'kabul et ve kapat',
    // Russian 
    'принять все', 'принять', 'принять и закрыть',
    // Japanese 
    'すべて許可', '許可', '許可して閉じる',
    // Korean 
    '모두 허용', '허용', '허용하고 닫기',
    // Chinese 
    '允许全部', '允许', '允许并关闭', '接受'
  ];


  // NEUTRAL, WON'T BE RELABELED (SETTINGS, PREFERENCES, DETAILS)
  const neutralLabels = [
    'manage', 'manage preferences', 'manage cookie preferences', 'customize',
    'settings', 'preferences', 
    'more details', 'view details', 'details', 'learn more', 'see more',
    'einstellungen', 'einstellungen ändern', 'préférences', 'gerenciar',
    'beheer', 'voorkeuren wijzigen', 'cookie-instellingen', 'cookie-instellingen beheren', 'cookie-instellingen aanpassen'
  ];



  // CONSENT LABELS THAT DEFINE CONTEXT OF BANNER

  const consentContext = /\b(cookie|cookies|consent|privacy|tracking|personal data|datenschutz|privacidad|confidentialité|rgpd|gdpr|necessary|essential|essentialen|necessaire|necesari|necesari|essenzial|niezb|necesar)\b/i;

  // Strong consent labels: on their own they are unambiguously cookie-banner
  // buttons, so they may be relabeled anywhere on the page.
  const strongRejectSignals = [
    'reject all', 'reject all cookies', 'reject non-essential', 'decline all', 'decline all cookies',
    'deny all', 'necessary only', 'essential only', 'i decline', 'continue without accepting',
    'do not accept', 'do not consent', 'refuse all', 'opt out', 'opt-out', 'disagree and close',
    'nur notwendige', 'alle ablehnen', 'alle ablehnen und schliessen', 'ablehnen und schliessen',
    'tout refuser', 'tout rejeter', 'rejeter tout', 'rechazar todas', 'rechazar todo', 'rechazar todas las cookies',
    'rifiuta tutti', 'rifiuta tutto', 'rifiuta e chiudi',
    'alleen noodzakelijke', 'alleen noodzakelijk', 'alleen functioneel', 'alleen essentiële',
    'odrzuć wszystkie', 'odrzuć wszystkie ciasteczka', 'wymagane tylko', 'tylko niezbędne'
  ];
  const strongAcceptSignals = [
    'accept all', 'accept all cookies', 'allow all', 'allow all cookies', 'i agree', 'i accept',
    'yes, i agree', 'agree and close',
    'alle akzeptieren', 'akzeptieren alle', 'alle akzeptieren und schliessen',
    'tout accepter', 'accepter tout',
    'aceptar todas', 'aceptar todo', 'aceptar todas las cookies',
    'accetta tutti', 'accetta tutto',
    'alles accepteren',
    'zgadzam się', 'zgadzam się na wszystkie'
  ];


  // WEAK LABELS, WILL ONLY RELABEL WITH CONSENTCONTEXT LABELS IN NEARBY
  const weakRejectSignals = [
    'reject', 'decline', 'deny', 'no thanks', 'refuse', 'disagree', 'object to all',
    'confirm choices', 'confirm selection', 'save choices', 'save selection', 'save preferences',
    'refuser', 'rifiuta', 'rechazar', 'weigeren', 'voorkeuren opslaan', 'standaardinstellingen gebruiken',
    'odrzuć', 'avvisa', 'odlehni', 'odmítnout', 'utasít', 'respinge', 'yok et', 'redda',
    'отклонить', 'отклонить все', 'отклоняем', 'отказаться'
  ];
  const weakAcceptSignals = [
    'consent', 'close', 'got it', 'ok', 'okay', 'agree', 'allow', 'accept', 'save',
    'oké', 'understood', 'verstaan', "d'accord", 'entendido', 'compreso',
    'akzeptieren', 'accepter', 'accetta', 'aceptar', 'accepteren', 'zgadzam',
    'avvisa', 'odkazuji', 'přijmout', 'felvet', 'accept', 'kabul et', 'onayla',
    'принять', 'согласен', 'согласна', '同意', '허용', '수락', '允许', '承諾', '승인'
  ];

  // Strong sets contain ONLY unambiguous labels — safe to relabel anywhere.
  // Weak sets are the catch-all: every original label that isn't explicitly
  // strong falls here and additionally requires a consent context before it
  // will be relabeled.
  const strongReject = new Set(strongRejectSignals.map(s => s.toLowerCase()));
  const strongAccept = new Set(strongAcceptSignals.map(s => s.toLowerCase()));
  const weakReject = new Set([...rejectLabels, ...weakRejectSignals].map(s => s.toLowerCase()));
  const weakAccept = new Set([...acceptLabels, ...weakAcceptSignals].map(s => s.toLowerCase()));

  function hasConsentSignal(text) {
    if (!text) return false;
    const t = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
    const check = (list) => {
      for (const label of list) {
        if (t.includes(` ${label} `) || t.includes(` ${label}-`) || t.includes(` ${label},`)) return true;
      }
      return false;
    };
    return check(strongReject) || check(strongAccept) ||
           consentContext.test(text) ||
           /cookie|consent|privacy|datenschutz|gdpr|rgpd/i.test(text);
  }

  // Walk up the tree: is this element inside a consent context?
  function isConsentContextElement(element) {
    if (!element) return false;
    let node = element;
    for (let depth = 0; node && node !== document.documentElement && depth < 12; depth++) {
      const ownText = (node.innerText || node.textContent || '').slice(0, 1500);
      if (hasConsentSignal(ownText)) return true;
      const label = (node.getAttribute?.('aria-label') || '') + ' ' + (node.getAttribute?.('title') || '');
      if (label && consentContext.test(label)) return true;
      node = node.parentElement;
    }
    return false;
  }

  function hasConsentAttribute(element) {
    const a = (element.getAttribute?.('aria-label') || '').toLowerCase();
    const t = (element.getAttribute?.('title') || '').toLowerCase();
    if (/\b(cookie|consent|privacy|datenschutz|gdpr|rgpd)\b/.test(a + ' ' + t)) return true;
    return /reject|decline|deny|necessary only|essential only|refuse|disagree|accept all|allow all|akzeptieren|accepter|acceptar|accetta|accepteren|avvisa|přijmout|onayla|принять|отклонить/.test(a + ' ' + t);
  }

  const cmpIframeRe = /privacy-mgmt|sourcepoint|consensu|cmp\.|consent\.|onetrust|cookiebot|didomi|quantcast|trustarc|usercentrics|fundingchoices|funding-choices|iubenda|osano|termly/i;
  // Inside a CMP iframe the whole document is a consent manager, so even
  // bare labels are safe; on a normal page we always require context.
  const inCmpIframe = window !== window.top &&
    (cmpIframeRe.test(location.href) || cmpIframeRe.test(location.ancestorOrigins?.[0] || ''));

  const wordBound = (label, text) =>
    text === label || text.startsWith(`${label} `) || text.endsWith(` ${label}`) || text.includes(` ${label} `);

  // True if this element is a cookie-consent (accept/reject) button.
  function isConsentButton(element) {
    return classifyRole(element) !== null;
  }








  // Load filters and user preferences
  async function initialize() {
    try {
      const url = chrome.runtime.getURL('filters.json');
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to load filters: ${response.status}`);
      }
      filters = await response.json();
      
      const result = await chrome.storage.sync.get(['userPreference', 'aggressiveMode', 'dataWorth']);
      userPreference = result.userPreference || 'reject';
      dataWorth = result.dataWorth || 0;



      console.log('[the Data Game] Initialized with preference:', userPreference);
    } catch (error) {
      console.error('[the Data Game] Failed to initialize:', error);
    }
  }

  // Check if element is visible
  function isVisible(element) {
    if (!element) return false;
    
    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      return false;
    }
    
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  // Find element using multiple selectors
  function findElement(selectors, root = document) {
    for (const selector of selectors) {
      try {
        // Handle pseudo-selectors like :has-text
        if (selector.includes(':has-text')) {
          const text = selector.match(/\('(.+?)'\)/)?.[1];
          if (text) {
            const elements = root.querySelectorAll(buttonSelector);
            for (const el of elements) {
              if (getButtonText(el).toLowerCase().includes(text.toLowerCase()) && isVisible(el)) {
                return el;
              }
            }
          }
        } else {
          const elements = root.querySelectorAll(selector);
          for (const el of elements) {
            if (isVisible(el)) {
              return el;
            }
          }
        }
      } catch (e) {
        // Invalid selector, skip
        continue;
      }
    }
    return null;
  }

  // A button that opens settings/details but is neither accept nor reject.
  function isNeutralButton(button) {
    const text = (getButtonText(button) || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (!text) return false;
    return neutralLabels.some((label) =>
      text === label ||
      text.startsWith(`${label} `) ||
      text.endsWith(` ${label}`) ||
      text.includes(` ${label} `) ||
      text.includes(label)
    );
  }

  // Classify a button's consent role from its label + context.
  //   'reject' / 'accept' — the button is a cookie-consent button.
  //   null                — anything else: no consent label, or a label that
  //                          doesn't sit in a consent context.
  // Every classification requires consent context (a nearby cookie/consent
  // banner, a consent-related aria-label, or a CMP iframe). Strong labels
  // like "Reject all" are unambiguous in wording; weak labels like "OK" or
  // "Close" additionally rely on that context, which is exactly why random
  // page buttons ("Book now", "Unlock", "Token") must never be relabeled.
  function classifyRole(button) {
    if (!button || isNeutralButton(button)) return null;
    const text = (getButtonText(button) || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (!text) return null;

    const inContext = inCmpIframe ||
      isConsentContextElement(button) ||
      hasConsentAttribute(button);
    if (!inContext) return null;

    if ([...strongReject].some(l => wordBound(l, text))) return 'reject';
    if ([...strongAccept].some(l => wordBound(l, text))) return 'accept';
    if ([...weakReject].some(l => wordBound(l, text))) return 'reject';
    if ([...weakAccept].some(l => wordBound(l, text))) return 'accept';
    return null;
  }

  // Find a consent button of the requested role inside `root`.
  function findButtonByText(want, root = document) {
    for (const button of root.querySelectorAll(buttonSelector)) {
      if (!isVisible(button)) continue;
      if (classifyRole(button) !== want) continue;
      console.log('[the Data Game] Found button by text:', getButtonText(button), button);
      return button;
    }
    return null;
  }

  function getButtonText(button) {
    return [
      button.innerText,
      button.textContent,
      button.getAttribute('aria-label'),
      button.getAttribute('title'),
      button instanceof HTMLInputElement ? button.value : ''
    ].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  }

  function findGenericBanner() {
    for (const button of document.querySelectorAll(buttonSelector)) {
      if (!isVisible(button)) continue;
      if (!isConsentButton(button)) continue;

      let container = button.parentElement;
      for (let depth = 0; container && container !== document.body && depth < 8; depth++) {
        if (isVisible(container) &&
            consentContext.test(container.innerText || container.textContent || '')) {
          return container;
        }
        container = container.parentElement;
      }
    }
    return null;
  }

  // Search in shadow DOMs
  function searchShadowDoms(selectors) {
    if (!filters?.shadowDomHosts) return null;
    
    for (const hostSelector of filters.shadowDomHosts) {
      const hosts = document.querySelectorAll(hostSelector);
      for (const host of hosts) {
        if (host.shadowRoot) {
          const element = findElement(selectors, host.shadowRoot);
          if (element) return element;
        }
      }
    }
    return null;
  }

  // Main banner detection logic — relabels buttons and logs the user's choice
  async function processCookieBanners() {
    if (!filters) {
      await initialize();
      if (!filters) return;
    }

    // Check if banner container exists
    let bannerContainer = findElement(filters.selectors.bannerContainers);
    if (!bannerContainer) {
      // Also check shadow DOMs
      bannerContainer = searchShadowDoms(filters.selectors.bannerContainers) ||
                        findGenericBanner();
      // If in a CMP iframe, skip container requirement — Sourcepoint, OneTrust
      // etc. render buttons inside a cross-origin iframe whose body doesn't
      // match top-frame container selectors.
      if (!bannerContainer && !inCmpIframe) return;
    }

    const scope = bannerContainer || document;

    // Find the reject button
    let rejectButton = findElement(filters.selectors.rejectButtons, scope);
    if (rejectButton && !isConsentButton(rejectButton) && !hasConsentAttribute(rejectButton)) {
      // Selector matched something loose (e.g. a generic [title*=...]) —
      // don't trust it without consent evidence.
      rejectButton = null;
    }
    if (!rejectButton) {
      rejectButton = searchShadowDoms(filters.selectors.rejectButtons);
      if (rejectButton && !isConsentButton(rejectButton) && !hasConsentAttribute(rejectButton)) {
        rejectButton = null;
      }
    }

    // Fallback: search by text content
    if (!rejectButton) {
      rejectButton = findButtonByText('reject', scope);
    }

    // Find the accept button
    let acceptButton = findButtonByText('accept', scope);
    // Don't relabel the same element twice if it happens to match both.
    if (acceptButton === rejectButton) acceptButton = null;

    // Try the full document if the scoped search missed it
    // (e.g. accept button is outside the banner container subtree).
    if (!acceptButton) {
      acceptButton = findButtonByText('accept', document);
      if (acceptButton === rejectButton) acceptButton = null;
    }

    // Last resort: if we found the reject button but no accept button,
    // grab the closest visible clickable sibling in the same button group.
    if (!acceptButton && rejectButton) {
      const rejectParent = rejectButton.parentElement;
      if (rejectParent) {
        for (const candidate of rejectParent.children) {
          if (candidate === rejectButton || !isVisible(candidate)) continue;
          if (isNeutralButton(candidate)) continue;
          const isClickable = buttonSelector.split(',').some(s => {
            try { return candidate.matches(s.trim()); } catch { return false; }
          });
          if (!isClickable) continue;
          const label = getButtonText(candidate).toLowerCase();
          if (rejectLabels.some(text => label.includes(text))) continue;
          // Never pick a button that already carries a bait label — it was
          // relabeled for the other role in a previous detection pass.
          if (label.includes('$')) continue;
          if (!isConsentButton(candidate) && !isConsentContextElement(candidate)) continue;
          acceptButton = candidate;
          break;
        }
      }
    }

    // Relabel buttons with the bait labels
    let relabeled = false;
    if (rejectButton) {
      relabeled = setButtonLabel(rejectButton, REJECT_BUTTON_LABEL()) || relabeled;
      observeBannerButton(rejectButton, 'reject');
    }
    if (acceptButton) {
      relabeled = setButtonLabel(acceptButton, ACCEPT_BUTTON_LABEL()) || relabeled;
      observeBannerButton(acceptButton, 'accept');
    }

    if (relabeled) {
      console.log('[the Data Game] Banner buttons relabeled. Awaiting user choice.', {
        reject: !!rejectButton,
        accept: !!acceptButton
      });
    }
  }

  // Set a button's visible text (handles nested elements)
  function setButtonLabel(button, label) {
    try {
      const currentText = button instanceof HTMLInputElement
        ? button.value.trim()
        : (button.innerText || button.textContent || '').trim();
      if (currentText === label && button.getAttribute('aria-label') === label &&
          button.getAttribute('data-justsayno-labeled') === 'true') {
        return false;
      }

      // Cross-contamination guard: a button already showing a valid bait
      // label keeps it — we never swap a correct "Get" into "Pay" or vice
      // versa. This protects against overlapping detection passes (the
      // MutationObserver plus the periodic re-scan) racing each other.
      const getLabel = () => `Get $${dataWorth.toFixed(2)}`;
      const payLabel = () => `Pay $${dataWorth.toFixed(2)}`;
      if (currentText === getLabel() || currentText === payLabel()) {
        if (currentText !== label) {
          console.warn('[the Data Game] Refusing to relabel already-baited button:', currentText, '->', label, button);
          return false;
        }
        return false;
      }

      if (button instanceof HTMLInputElement) {
        button.value = label;
      } else {
        const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        if (textNodes.length > 0) {
          textNodes[0].textContent = label;
          for (const textNode of textNodes.slice(1)) {
            textNode.textContent = '';
          }
        } else if (button.childElementCount === 0) {
          button.textContent = label;
        } else {
          button.appendChild(document.createTextNode(label));
        }
      }
      if (button.getAttribute('aria-label') !== label) {
        button.setAttribute('aria-label', label);
      }
      if (button.getAttribute('data-justsayno-labeled') !== 'true') {
        button.setAttribute('data-justsayno-labeled', 'true');
      }
      return true;
    } catch (error) {
      console.error('[the Data Game] Failed to relabel button:', error);
      return false;
    }
  }

  // Listen for the user clicking a banner button, then log the choice
  function observeBannerButton(button, choice) {
    if (observedButtons.has(button)) return;
    observedButtons.add(button);
    button.addEventListener('click', async () => {
      console.log(`[the Data Game] User clicked "${choice}" button on`, window.location.href, 'at', new Date().toISOString());

      // Update local stats: "Get" adds the data worth to the balance,
      // "Pay" subtracts it
      try {
        const worth = (await chrome.storage.sync.get('dataWorth')).dataWorth || 0;
        const delta = choice === 'reject' ? worth : -worth;

        const result = await chrome.storage.local.get([
          'totalClicks', 'clicksThisMonth', 'totalBalance', 'monthlyBalance'
        ]);
        await chrome.storage.local.set({
          totalClicks: (result.totalClicks || 0) + 1,
          clicksThisMonth: (result.clicksThisMonth || 0) + 1,
          totalBalance: (result.totalBalance || 0) + delta,
          monthlyBalance: (result.monthlyBalance || 0) + delta,
          lastClick: new Date().toISOString()
        });
      } catch (error) {
        console.error('[the Data Game] Failed to update stats:', error);
      }

      // Notify background script
      chrome.runtime.sendMessage({
        type: 'BANNER_CHOICE',
        choice,
        url: window.location.href,
        timestamp: Date.now()
      }).catch(() => {
        // Ignore errors if background script isn't ready
      });
    });
  }


  // Initialize and start observing
  initialize().then(() => {
    // Initial check
    processCookieBanners();
    
    // Watch for dynamically loaded banners
    const observer = new MutationObserver((mutations) => {
      // Debounce: only check after mutations settle
      clearTimeout(observer.timeout);
      observer.timeout = setTimeout(processCookieBanners, 300);
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    // Also check periodically for stubborn banners
    setInterval(processCookieBanners, 2000);
  });

  console.log('[the Data Game] Content script loaded');
})();
