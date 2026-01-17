/**
 * Server-side utility for Kinopoisk scraper
 * This wraps the Puppeteer-based scraper to be used in React Router server-side code
 */

// Import the scraper function from the scripts directory
// Note: This will only work on the server-side (Node.js environment)
// Path is relative to project root
import { openKinopoiskSearch } from "../../../scripts/scraper/kinopoisk-scraper.js";

/**
 * Scrapes Kinopoisk for a movie/TV series ID using the original title
 * @param {string} originalTitle - The original title to search for
 * @returns {Promise<string|null>} - First data-id value or null if not found
 */
export async function scrapeKinopoiskId(originalTitle) {
  if (!originalTitle || typeof originalTitle !== "string") {
    console.warn("⚠️  Invalid original title provided to scraper");
    return null;
  }

  try {
    // Run the scraper and get the first data-id
    const dataId = await openKinopoiskSearch(originalTitle);
    
    // Log the result (as requested by user)
    if (dataId) {
      console.log(`✅ Kinopoisk scraper result for "${originalTitle}": ${dataId}`);
    } else {
      console.log(`⚠️  Kinopoisk scraper found no data-id for "${originalTitle}"`);
    }
    
    return dataId;
  } catch (error) {
    console.error(`❌ Kinopoisk scraper error for "${originalTitle}":`, error.message);
    // Don't throw - just return null so the page can still load
    return null;
  }
}

