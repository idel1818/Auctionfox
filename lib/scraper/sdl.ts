/**
 * SDL Property Auctions Scraper
 *
 * Target: https://www.sdlauctions.co.uk
 *
 * SDL is one of the largest UK property auction houses.
 * They run regular national auctions.
 */

import type { AuctionHouseScraper, ScrapedLot } from "./base";

export class SDLScraper implements AuctionHouseScraper {
  name = "SDL Property Auctions";
  slug = "sdl";
  baseUrl = "https://www.sdlauctions.co.uk";

  async scrape(): Promise<ScrapedLot[]> {
    console.log(`[${this.name}] Starting scrape...`);

    // Production implementation:
    //
    // const browser = await chromium.launch({ headless: true });
    // const page = await browser.newPage();
    // await page.goto(`${this.baseUrl}/property-search/`);
    // await randomDelay();
    //
    // Extract lot listings:
    // - Navigate through upcoming auction catalogue
    // - For each lot, extract: title, address, guide price, images
    // - Follow lot detail links for full data
    // - Check for legal pack download links
    //
    // Pagination: SDL typically shows all lots for an auction on one page
    // but may have multiple upcoming auctions to iterate through.

    console.log(`[${this.name}] Scrape complete (stub)`);
    return [];
  }
}
