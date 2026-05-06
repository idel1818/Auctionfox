/**
 * Base Scraper Interface
 *
 * Each auction house scraper implements this interface.
 * In production, uses Playwright for browser automation.
 */

export interface ScrapedLot {
  lot_number: string;
  title: string;
  address: string;
  postcode: string;
  guide_price_low: number;
  guide_price_high: number;
  auction_date: string;
  property_type: string;
  images: string[];
  description: string;
  legal_pack_url: string | null;
  lot_url: string;
}

export interface AuctionHouseScraper {
  name: string;
  slug: string;
  baseUrl: string;

  scrape(): Promise<ScrapedLot[]>;
}

/**
 * Randomised delay between requests to respect rate limits.
 * Range: 2-8 seconds
 */
export function randomDelay(): Promise<void> {
  const ms = Math.random() * 6000 + 2000;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry wrapper for scraper operations.
 * Max 3 attempts with exponential backoff.
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.warn(
        `[Scraper] Attempt ${attempt}/${maxAttempts} failed:`,
        lastError.message
      );
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
      }
    }
  }

  throw lastError;
}
