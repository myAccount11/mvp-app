# Kinopoisk Scraper

A web scraper for Kinopoisk.ru using Puppeteer.

## Setup

1. Navigate to the scraper directory:
```bash
cd scripts/scraper
```

2. Install dependencies:
```bash
npm install
```

**Note**: Puppeteer will download Chromium automatically during installation.

## Usage

### Run the scraper:

```bash
npm start
# or
node kinopoisk-scraper.js
```

### Use as a module:

```javascript
import { openKinopoiskAndHandleCaptcha } from './kinopoisk-scraper.js';

await openKinopoiskAndHandleCaptcha();
```

## Current Functionality

The scraper currently:
1. Opens Kinopoisk.ru in a browser
2. Waits for and clicks the captcha button (id="js-button")

## Script Structure

The script is organized into separate functions:

- `wait(ms)` - Helper function for delays
- `launchBrowser()` - Launches Puppeteer browser
- `createPage(browser)` - Creates and configures a new page
- `navigateToKinopoisk(page)` - Navigates to Kinopoisk.ru
- `handleCaptcha(page)` - Waits for and clicks captcha button
- `openKinopoiskAndHandleCaptcha()` - Main function that orchestrates all steps

## Notes

- Uses `headless: false` so you can see the browser in action
- Configured with realistic browser headers and user agent
- Includes proper error handling and cleanup
