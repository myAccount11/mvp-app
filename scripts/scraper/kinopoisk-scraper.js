import puppeteer from "puppeteer-extra";
import StealthPlugin from "puppeteer-extra-plugin-stealth";

// Use stealth plugin to avoid detection
puppeteer.use(StealthPlugin());

/**
 * Helper function to wait/delay (replacement for deprecated page.waitForTimeout)
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<void>}
 */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Launches a Puppeteer browser instance with stealth mode
 * @returns {Promise<import('puppeteer').Browser>}
 */
async function launchBrowser() {
  const browser = await puppeteer.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--disable-web-security",
      "--disable-features=IsolateOrigins,site-per-process",
      "--window-size=1920,1080",
    ],
    defaultViewport: {
      width: 1920,
      height: 1080,
    },
    ignoreHTTPSErrors: true,
  });
  return browser;
}

/**
 * Creates a new page with configured settings and anti-detection measures
 * @param {import('puppeteer').Browser} browser
 * @returns {Promise<import('puppeteer').Page>}
 */
async function createPage(browser) {
  const page = await browser.newPage();

  // Set realistic user agent
  await page.setUserAgent(
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
  );

  // Set extra headers to look more like a real browser
  await page.setExtraHTTPHeaders({
    "Accept-Language": "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Encoding": "gzip, deflate, br",
    Connection: "keep-alive",
    "Upgrade-Insecure-Requests": "1",
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Cache-Control": "max-age=0",
  });

  // Set timeouts
  page.setDefaultNavigationTimeout(60000);
  page.setDefaultTimeout(60000);

  // Override webdriver property
  await page.evaluateOnNewDocument(() => {
    // Remove webdriver property
    Object.defineProperty(navigator, "webdriver", {
      get: () => false,
    });

    // Override plugins to make it look like a real browser
    Object.defineProperty(navigator, "plugins", {
      get: () => [1, 2, 3, 4, 5],
    });

    // Override languages
    Object.defineProperty(navigator, "languages", {
      get: () => ["ru-RU", "ru", "en-US", "en"],
    });

    // Override Chrome object
    window.chrome = {
      runtime: {},
    };

    // Override permissions
    const originalQuery = window.navigator.permissions.query;
    window.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({ state: Notification.permission })
        : originalQuery(parameters);
  });

  return page;
}

/**
 * Navigates to Kinopoisk.ru search page with query
 * @param {import('puppeteer').Page} page
 * @param {string} originalTitle - The original title to search for
 * @returns {Promise<void>}
 */
async function navigateToKinopoiskSearch(page, originalTitle) {
  // Build search URL: spaces become + in query parameter
  const queryParam = originalTitle.replace(/\s+/g, "+");
  const searchUrl = `https://www.kinopoisk.ru/index.php?kp_query=${queryParam}`;

  console.log(`🌐 Navigating to: ${searchUrl}`);

  await page.goto(searchUrl, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });

  console.log("✅ Page loaded successfully");
}

/**
 * Finds the parent element with class "element most_wanted" and extracts the first data-id from <a> tag
 * @param {import('puppeteer').Page} page
 * @returns {Promise<string|null>} - First data-id value or null if not found
 */
async function extractFirstDataId(page) {
  console.log("🔍 Looking for parent element with class 'element most_wanted'...");

  try {

    // Wait for the parent element to appear (element with both classes)
    await page.waitForSelector(".element.most_wanted", {
      visible: true,
      timeout: 30000,
    });

    console.log("✅ Parent element found");

    // Extract the first data-id value from <a> tag inside the parent element
    const dataId = await page.evaluate(() => {
      // Try different selector variations
      let parentElement = document.querySelector(".element.most_wanted");

      // If not found, try with space in class selector
      if (!parentElement) {
        parentElement = document.querySelector('[class="element most_wanted"]');
      }

      // If still not found, try just the class
      if (!parentElement) {
        parentElement = document.querySelector(".most_wanted");
      }

      if (!parentElement) {
        return null;
      }

      // Find the first <a> tag with data-id attribute inside the parent element
      const firstLink = parentElement.querySelector("a[data-id]");
      if (!firstLink) {
        return null;
      }

      return firstLink.getAttribute("data-id");
    });

    if (dataId) {
      console.log(`✅ Found data-id: ${dataId}`);
    } else {
      console.log("⚠️  No data-id attribute found in <a> tags");
    }

    return dataId;
  } catch (error) {
    if (error.name === "TimeoutError") {
      console.log("⚠️  Parent element '.element.most_wanted' not found within timeout");
      return null;
    } else {
      throw new Error(`Failed to extract data-id: ${error.message}`);
    }
  }
}

/**
 * Waits for the captcha button to appear and clicks it
 * @param {import('puppeteer').Page} page
 * @returns {Promise<void>}
 */
// COMMENTED OUT FOR NOW
/*
async function handleCaptcha(page) {
  console.log("🔍 Waiting for captcha button (id='js-button')...");

  try {
    // Wait for the captcha button to appear (visible and clickable)
    await page.waitForSelector("#js-button", {
      visible: true,
      timeout: 30000,
    });

    console.log("✅ Captcha button found");

    // Move mouse to button before clicking (more human-like)
    const button = await page.$("#js-button");
    if (button) {
      const box = await button.boundingBox();
      if (box) {
        // Move mouse to button with slight random offset
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
        await wait(100 + Math.random() * 200); // Random small delay
      }
    }

    // Click the captcha button
    await page.click("#js-button", { delay: 50 + Math.random() * 50 });
    console.log("✅ Captcha button clicked");

    // Wait a bit after clicking to allow any redirects/updates
    await wait(3000);
  } catch (error) {
    if (error.name === "TimeoutError") {
      console.log("⚠️  Captcha button not found within timeout (page may not require captcha)");
      // Don't throw error - continue execution
    } else {
      throw new Error(`Failed to handle captcha: ${error.message}`);
    }
  }
}
*/

/**
 * Main function to open Kinopoisk search page and extract first data-id
 * @param {string} originalTitle - The original title to search for
 * @returns {Promise<string|null>} - First data-id value or null if not found
 */
export async function openKinopoiskSearch(originalTitle = "breaking bad") {
  let browser = null;

  try {
    console.log(`🚀 Starting Kinopoisk scraper for: "${originalTitle}"...\n`);

    // Step 1: Launch browser
    console.log("Step 1: Launching browser...");
    browser = await launchBrowser();
    console.log("✅ Browser launched\n");

    // Step 2: Create page
    console.log("Step 2: Creating page...");
    const page = await createPage(browser);
    console.log("✅ Page created\n");

    // Step 3: Navigate to Kinopoisk search page
    console.log("Step 3: Navigating to Kinopoisk search...");
    await navigateToKinopoiskSearch(page, originalTitle);
    console.log("");

    // Step 4: Extract first data-id value from <a> tag
    console.log("Step 4: Extracting first data-id value...");
    const dataId = await extractFirstDataId(page);
    console.log("");

    // Step 5: Handle captcha (COMMENTED OUT FOR NOW)
    // console.log("Step 5: Handling captcha...");
    // await handleCaptcha(page);
    // console.log("");

    console.log("✅ All steps completed successfully!");

    // Return the data-id value
    return dataId;
  } catch (error) {
    console.error("❌ Error:", error.message);
    if (error.stack) {
      console.error("Stack trace:", error.stack);
    }
    throw error;
  } finally {
    // Always close the browser
    if (browser) {
      console.log("\n🔒 Closing browser...");
      await browser.close();
      console.log("✅ Browser closed");
    }
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  // Get title from command line argument or use default
  const title = process.argv[2] || "breaking bad";

  openKinopoiskSearch(title)
    .then((dataId) => {
      if (dataId) {
        console.log(`\n✅ Script completed successfully! Data-ID: ${dataId}`);
      } else {
        console.log("\n✅ Script completed, but no data-id was found");
      }
      process.exit(0);
    })
    .catch((error) => {
      console.error("\n❌ Script failed:", error.message);
      process.exit(1);
    });
}
