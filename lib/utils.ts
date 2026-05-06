import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatPriceRange(low: number, high: number): string {
  if (low === high) return formatPrice(low);
  return `${formatPrice(low)} - ${formatPrice(high)}`;
}

export function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getScoreColor(score: number): string {
  if (score >= 70) return "text-fox-green";
  if (score >= 40) return "text-fox-orange";
  return "text-fox-red";
}

export function getScoreBgColor(score: number): string {
  if (score >= 70) return "bg-fox-green/20 text-fox-green";
  if (score >= 40) return "bg-fox-orange/20 text-fox-orange";
  return "bg-fox-red/20 text-fox-red";
}

export function getRiskColor(risk: string): string {
  switch (risk) {
    case "low":
      return "text-fox-green";
    case "medium":
      return "text-fox-orange";
    case "high":
      return "text-fox-red";
    case "critical":
      return "text-fox-red";
    default:
      return "text-fox-text-secondary";
  }
}

export function getRiskBgColor(risk: string): string {
  switch (risk) {
    case "low":
      return "bg-fox-green/20 text-fox-green";
    case "medium":
      return "bg-fox-orange/20 text-fox-orange";
    case "high":
      return "bg-fox-red/20 text-fox-red";
    case "critical":
      return "bg-fox-red/30 text-fox-red";
    default:
      return "bg-fox-bg-card text-fox-text-secondary";
  }
}

export function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 3) + "...";
}

export const UK_REGIONS = [
  "London",
  "South East",
  "South West",
  "East of England",
  "East Midlands",
  "West Midlands",
  "North West",
  "North East",
  "Yorkshire and the Humber",
  "Wales",
  "Scotland",
  "Northern Ireland",
] as const;

export const LONDON_BOROUGHS = [
  "Barking and Dagenham",
  "Barnet",
  "Bexley",
  "Brent",
  "Bromley",
  "Camden",
  "City of London",
  "Croydon",
  "Ealing",
  "Enfield",
  "Greenwich",
  "Hackney",
  "Hammersmith and Fulham",
  "Haringey",
  "Harrow",
  "Havering",
  "Hillingdon",
  "Hounslow",
  "Islington",
  "Kensington and Chelsea",
  "Kingston upon Thames",
  "Lambeth",
  "Lewisham",
  "Merton",
  "Newham",
  "Redbridge",
  "Richmond upon Thames",
  "Southwark",
  "Sutton",
  "Tower Hamlets",
  "Waltham Forest",
  "Wandsworth",
  "Westminster",
] as const;
