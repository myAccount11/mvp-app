/**
 * Iframe configuration for video players
 */

export const IFRAME_CONFIG = {
  // Base URL for iframe cloud player
  BASE_URL: "https://iframe.cloud/iframe",
};

/**
 * Get iframe URL for Kinopoisk ID
 * @param {string} dataId - Kinopoisk data ID
 * @returns {string} - Full iframe URL
 */
export function getIframeUrl(dataId) {
  if (!dataId) return null;
  return `${IFRAME_CONFIG.BASE_URL}/${dataId}`;
}

