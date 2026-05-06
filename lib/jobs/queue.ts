/**
 * BullMQ Queue Configuration
 *
 * In production, this connects to Redis via Upstash.
 * For local development, jobs are stubbed.
 */

export const QUEUE_NAMES = {
  SCRAPE: "scrape-auction-house",
  PROCESS_LOT: "process-lot",
  ANALYSE_LOT: "analyse-lot",
  SEND_NOTIFICATION: "send-notification",
  REQUEST_LEGAL_PACK: "request-legal-pack",
} as const;

export interface ScrapeJob {
  auctionHouseId: string;
  auctionHouseSlug: string;
}

export interface ProcessLotJob {
  lotId: string;
}

export interface AnalyseLotJob {
  lotId: string;
  includeLegalPack: boolean;
}

export interface NotificationJob {
  userId: string;
  alertId: string;
  lotId: string;
  channels: ("email" | "sms" | "push")[];
}

export interface LegalPackRequestJob {
  lotId: string;
  userId: string;
  auctionHouseEmail: string;
}

/**
 * Stub queue for development.
 * In production, replace with:
 *
 * import { Queue } from "bullmq";
 * import Redis from "ioredis";
 *
 * const connection = new Redis(process.env.UPSTASH_REDIS_URL!);
 * export const scrapeQueue = new Queue(QUEUE_NAMES.SCRAPE, { connection });
 */
export function enqueueJob(
  queueName: string,
  data: Record<string, unknown>,
  opts?: { delay?: number; attempts?: number }
): { jobId: string; status: string } {
  console.log(`[Queue] Enqueued job on ${queueName}:`, data, opts);
  return {
    jobId: `${queueName}-${Date.now()}`,
    status: "queued",
  };
}

/**
 * Cron schedule definitions for scraper jobs.
 * In production, use BullMQ's repeat option:
 *
 * scrapeQueue.add("scrape", { auctionHouseSlug: "allsop" }, {
 *   repeat: { pattern: "0 *\/6 * * *" }
 * });
 */
export const SCRAPE_SCHEDULES: Record<
  string,
  { cron: string; description: string }
> = {
  allsop: { cron: "0 */6 * * *", description: "Every 6 hours" },
  iamsold: { cron: "0 */6 * * *", description: "Every 6 hours" },
  sdl: { cron: "0 */6 * * *", description: "Every 6 hours" },
  bidx1: { cron: "0 */6 * * *", description: "Every 6 hours" },
  savills: { cron: "0 */8 * * *", description: "Every 8 hours" },
  barnard_marcus: { cron: "0 */6 * * *", description: "Every 6 hours" },
  network_auctions: { cron: "0 */6 * * *", description: "Every 6 hours" },
  paul_fosh: { cron: "0 */12 * * *", description: "Every 12 hours" },
  auction_house_uk: { cron: "0 */6 * * *", description: "Every 6 hours" },
  clive_emson: { cron: "0 */12 * * *", description: "Every 12 hours" },
};
