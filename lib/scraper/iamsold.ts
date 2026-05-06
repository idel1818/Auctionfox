/**
 * iamsold Auction House Scraper
 *
 * Target: https://www.iamsold.co.uk
 *
 * iamsold is a "Modern Method of Auction" platform.
 * Listings are typically available on their search page.
 */

import type { AuctionHouseScraper, ScrapedLot } from "./base";

export class IamsoldScraper implements AuctionHouseScraper {
  name = "iamsold";
  slug = "iamsold";
  baseUrl = "https://www.iamsold.co.uk";

  async scrape(): Promise<ScrapedLot[]> {
    console.log(`[${this.name}] Starting scrape...`);

    // Production implementation:
    //
    // const browser = await chromium.launch({ headless: true });
    // const page = await browser.newPage();
    // await page.goto(`${this.baseUrl}/properties`);
    // await randomDelay();
    //
    // Handle pagination:
    // while (hasNextPage) {
    //   const lotCards = await page.$$('.property-card');
    //   for (const card of lotCards) {
    //     const lotUrl = await card.$eval('a', el => el.href);
    //     await randomDelay();
    //     const lot = await withRetry(() => this.scrapeLotDetail(page, lotUrl));
    //     lots.push(lot);
    //   }
    //   await page.click('.pagination-next');
    //   await randomDelay();
    // }

    console.log(`[${this.name}] Scrape complete (stub)`);
    return [];
  }
}
