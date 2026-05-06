/**
 * Allsop Auction House Scraper
 *
 * Target: https://www.allsop.co.uk/search/
 *
 * In production, this uses Playwright to:
 * 1. Navigate to the auction calendar/catalogue
 * 2. Iterate through upcoming auctions
 * 3. For each auction, paginate through lot listings
 * 4. Extract structured data from each lot page
 * 5. Handle image galleries, legal pack links, etc.
 */

import type { AuctionHouseScraper, ScrapedLot } from "./base";

export class AllsopScraper implements AuctionHouseScraper {
  name = "Allsop";
  slug = "allsop";
  baseUrl = "https://www.allsop.co.uk";

  async scrape(): Promise<ScrapedLot[]> {
    console.log(`[${this.name}] Starting scrape...`);

    // Production implementation:
    //
    // const browser = await chromium.launch({ headless: true });
    // const context = await browser.newContext({
    //   userAgent: "Mozilla/5.0 ...",
    // });
    // const page = await context.newPage();
    //
    // await page.goto(`${this.baseUrl}/search/?type=auction`);
    // await randomDelay();
    //
    // const lots: ScrapedLot[] = [];
    // const lotLinks = await page.$$eval('.lot-card a', els => els.map(e => e.href));
    //
    // for (const link of lotLinks) {
    //   await randomDelay();
    //   const lotData = await withRetry(() => this.scrapeLotPage(page, link));
    //   lots.push(lotData);
    // }
    //
    // await browser.close();
    // return lots;

    console.log(`[${this.name}] Scrape complete (stub)`);
    return [];
  }

  // private async scrapeLotPage(page: Page, url: string): Promise<ScrapedLot> {
  //   await page.goto(url);
  //   return {
  //     lot_number: await page.$eval('.lot-number', el => el.textContent?.trim() || ''),
  //     title: await page.$eval('h1', el => el.textContent?.trim() || ''),
  //     address: await page.$eval('.address', el => el.textContent?.trim() || ''),
  //     postcode: extracted from address,
  //     guide_price_low: parsed from price text,
  //     guide_price_high: parsed from price text,
  //     auction_date: parsed from date element,
  //     property_type: inferred from title/description,
  //     images: await page.$$eval('.gallery img', imgs => imgs.map(i => i.src)),
  //     description: await page.$eval('.description', el => el.textContent?.trim() || ''),
  //     legal_pack_url: await page.$eval('.legal-pack a', el => el.href).catch(() => null),
  //     lot_url: url,
  //   };
  // }
}
