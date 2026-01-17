import { scrapeKinopoiskId } from "../services/scraper/kinopoiskScraper";

/**
 * API endpoint for Kinopoisk scraper
 * GET /api/kinopoisk?title=...
 * Returns the first data-id found for the given title
 */
export async function loader({ request }) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title");

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return Response.json(
      { error: "Title parameter is required" },
      { status: 400 }
    );
  }

  try {
    // Run the scraper server-side
    const dataId = await scrapeKinopoiskId(title.trim());

    if (dataId) {
      return Response.json({
        success: true,
        dataId,
        title: title.trim(),
      });
    } else {
      return Response.json({
        success: false,
        dataId: null,
        title: title.trim(),
        message: "No data-id found",
      });
    }
  } catch (error) {
    console.error("Kinopoisk scraper API error:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "Failed to scrape Kinopoisk",
        title: title.trim(),
      },
      { status: 500 }
    );
  }
}

