/**
 * Job Processors
 *
 * In production, each processor is registered as a BullMQ Worker:
 *
 * import { Worker } from "bullmq";
 * const worker = new Worker(QUEUE_NAMES.PROCESS_LOT, processLotHandler, { connection });
 */

import { QUEUE_NAMES, enqueueJob } from "./queue";
import type { ScrapeJob, ProcessLotJob, AnalyseLotJob } from "./queue";

export async function processScrapeJob(data: ScrapeJob): Promise<void> {
  console.log(`[Scraper] Starting scrape for ${data.auctionHouseSlug}`);

  // In production:
  // 1. Load scraper config from auction_houses table
  // 2. Launch Playwright browser
  // 3. Navigate to auction house catalogue
  // 4. Extract lot listings with pagination
  // 5. Upsert into lots table
  // 6. Enqueue PROCESS_LOT for each new/updated lot

  console.log(`[Scraper] Completed scrape for ${data.auctionHouseSlug}`);
}

export async function processLotJob(data: ProcessLotJob): Promise<void> {
  console.log(`[ProcessLot] Processing lot ${data.lotId}`);

  // In production:
  // 1. Fetch EPC data from MHCLG EPC API
  // 2. Fetch flood risk from Environment Agency Flood API
  // 3. Fetch comparables from Land Registry Price Paid API
  // 4. Download legal pack PDF if URL exists
  // 5. Enqueue ANALYSE_LOT job

  enqueueJob(QUEUE_NAMES.ANALYSE_LOT, {
    lotId: data.lotId,
    includeLegalPack: false,
  });

  console.log(`[ProcessLot] Completed processing lot ${data.lotId}`);
}

export async function analyseLotJob(data: AnalyseLotJob): Promise<void> {
  console.log(`[AnalyseLot] Analysing lot ${data.lotId}`);

  // In production:
  // 1. Gather all lot data, EPC, flood, comparables
  // 2. If legal pack PDF received, extract text via pdfplumber microservice
  // 3. Construct structured prompt for Claude
  // 4. Call Claude API with 30s timeout
  // 5. Parse structured JSON response
  // 6. Persist to lot_ai_analysis table
  // 7. Run alert matching

  console.log(`[AnalyseLot] Completed analysis for lot ${data.lotId}`);
}
