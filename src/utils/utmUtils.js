/**
 * Utility to automatically append UTM campaign tracking parameters
 * to outbound external links.
 */

const UTM_PARAMS = {
  utm_source: 'portfolio',
  utm_medium: 'referral',
  utm_campaign: 'rahul_ojha_portfolio',
};

/**
 * Checks whether a given URL string points to an external site.
 * @param {string} url
 * @returns {boolean}
 */
export function isExternalUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
}

/**
 * Appends standard UTM parameters to an external URL if not already present.
 * @param {string} url
 * @param {Record<string, string>} customParams
 * @returns {string}
 */
export function appendUtmParameters(url, customParams = {}) {
  if (!url || !isExternalUrl(url)) {
    return url;
  }

  try {
    const parsed = new URL(url);

    // Don't modify same-host links
    if (typeof window !== 'undefined' && parsed.hostname === window.location.hostname) {
      return url;
    }

    const paramsToSet = { ...UTM_PARAMS, ...customParams };
    for (const [key, value] of Object.entries(paramsToSet)) {
      if (!parsed.searchParams.has(key)) {
        parsed.searchParams.set(key, value);
      }
    }

    return parsed.toString();
  } catch {
    // If URL parsing fails, return original
    return url;
  }
}

/**
 * Attaches a global click listener that intercepts external link clicks
 * and ensures they have UTM parameters and rel="noopener noreferrer".
 */
export function initializeUtmAutoTracker() {
  if (typeof window === 'undefined') return;

  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a');
    if (!anchor || !anchor.href) return;

    if (isExternalUrl(anchor.href)) {
      // Ensure safe opener
      if (!anchor.rel) {
        anchor.rel = 'noopener noreferrer';
      }

      // If UTM params aren't appended yet, append them to href
      const enhancedHref = appendUtmParameters(anchor.href);
      if (enhancedHref !== anchor.href) {
        anchor.href = enhancedHref;
      }
    }
  }, { capture: true });
}

export default {
  isExternalUrl,
  appendUtmParameters,
  initializeUtmAutoTracker,
};
