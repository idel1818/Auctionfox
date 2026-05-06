import type { Lot, LotAiAnalysis, AuctionHouse, Comparable } from "@/types";

const auctionHouses: Omit<AuctionHouse, "id">[] = [
  {
    name: "Allsop",
    slug: "allsop",
    base_url: "https://www.allsop.co.uk",
    scraper_config: { type: "playwright", selectors: {} },
    last_scraped_at: new Date().toISOString(),
    total_lots_scraped: 120,
    is_active: true,
  },
  {
    name: "iamsold",
    slug: "iamsold",
    base_url: "https://www.iamsold.co.uk",
    scraper_config: { type: "playwright", selectors: {} },
    last_scraped_at: new Date().toISOString(),
    total_lots_scraped: 85,
    is_active: true,
  },
  {
    name: "SDL Property Auctions",
    slug: "sdl",
    base_url: "https://www.sdlauctions.co.uk",
    scraper_config: { type: "playwright", selectors: {} },
    last_scraped_at: new Date().toISOString(),
    total_lots_scraped: 95,
    is_active: true,
  },
];

const ukAddresses = [
  { address: "42 Mortimer Road, Kensal Rise", postcode: "NW10 5SN", region: "London" },
  { address: "17 Victoria Terrace, Headingley", postcode: "LS6 1AE", region: "Yorkshire and the Humber" },
  { address: "8 St James Court, Accrington", postcode: "BB5 1NQ", region: "North West" },
  { address: "Flat 3, 15 Marine Parade, Brighton", postcode: "BN2 1TL", region: "South East" },
  { address: "29 Cwm Road, Hafod, Swansea", postcode: "SA1 2AY", region: "Wales" },
  { address: "Unit 4, Riverside Industrial Estate, Dartford", postcode: "DA1 5BJ", region: "South East" },
  { address: "The Old Forge, Lower Broadheath", postcode: "WR2 6QR", region: "West Midlands" },
  { address: "55 Maple Drive, Gedling, Nottingham", postcode: "NG4 3JE", region: "East Midlands" },
  { address: "Land at Vicarage Lane, Hoo, Rochester", postcode: "ME3 9LB", region: "South East" },
  { address: "12 Grosvenor Place, Jesmond, Newcastle", postcode: "NE2 2RD", region: "North East" },
  { address: "Flat 7, Waverly House, Clapham", postcode: "SW4 7AX", region: "London" },
  { address: "23 Coronation Street, Salford", postcode: "M5 3RX", region: "North West" },
  { address: "The Barn, Chipping Norton", postcode: "OX7 5TG", region: "South East" },
  { address: "91 Park Avenue, Hull", postcode: "HU5 3EW", region: "Yorkshire and the Humber" },
  { address: "14 Queen Street, Exeter", postcode: "EX4 3SR", region: "South West" },
  { address: "Flat 2, The Crescent, Scarborough", postcode: "YO11 2PW", region: "Yorkshire and the Humber" },
  { address: "37 Station Road, Llanelli", postcode: "SA15 1AN", region: "Wales" },
  { address: "5 Orchard Close, Cheltenham", postcode: "GL50 2AB", region: "South West" },
  { address: "19 Brunswick Road, Liverpool", postcode: "L6 1AE", region: "North West" },
  { address: "Plot 3, Eastfield Lane, Dereham", postcode: "NR19 1NB", region: "East of England" },
  { address: "28 Albert Road, Southsea", postcode: "PO5 2SF", region: "South East" },
  { address: "Flat 1, 44 Montague Street, Bloomsbury", postcode: "WC1B 5BJ", region: "London" },
  { address: "The Coach House, Alderley Edge", postcode: "SK9 7QD", region: "North West" },
  { address: "66 Bath Road, Reading", postcode: "RG1 6NS", region: "South East" },
  { address: "11 Market Square, Aylesbury", postcode: "HP20 1TW", region: "South East" },
  { address: "Warehouse Unit, Digbeth, Birmingham", postcode: "B5 6DY", region: "West Midlands" },
  { address: "3 Cliff Road, Newquay", postcode: "TR7 1SG", region: "South West" },
  { address: "72 Leith Walk, Edinburgh", postcode: "EH6 5HB", region: "Scotland" },
  { address: "15 Priory Street, Cardigan", postcode: "SA43 1BU", region: "Wales" },
  { address: "Flat 9, Regency Court, Harrogate", postcode: "HG1 1EE", region: "Yorkshire and the Humber" },
  { address: "The Granary, Framlingham", postcode: "IP13 9BQ", region: "East of England" },
  { address: "41 Oxford Street, Whitstable", postcode: "CT5 1DB", region: "South East" },
  { address: "2 Pembroke Place, Dublin Road, Belfast", postcode: "BT2 7JE", region: "Northern Ireland" },
  { address: "85 London Road, Leicester", postcode: "LE2 0PF", region: "East Midlands" },
  { address: "Flat 4, Clifton Village, Bristol", postcode: "BS8 1BN", region: "South West" },
  { address: "7 Rose Lane, Norwich", postcode: "NR1 1BY", region: "East of England" },
  { address: "33 Castle Street, Shrewsbury", postcode: "SY1 2BQ", region: "West Midlands" },
  { address: "The Bakehouse, Whitby", postcode: "YO21 3DA", region: "Yorkshire and the Humber" },
  { address: "16 Westgate, Peterborough", postcode: "PE1 1RG", region: "East of England" },
  { address: "Flat 6, Merchant City, Glasgow", postcode: "G1 1HL", region: "Scotland" },
  { address: "49 High Street, Lewes", postcode: "BN7 2LU", region: "South East" },
  { address: "21 Brindley Place, Birmingham", postcode: "B1 2JB", region: "West Midlands" },
  { address: "The Stables, Henley-on-Thames", postcode: "RG9 2AA", region: "South East" },
  { address: "10 King Street, Wigan", postcode: "WN1 1BY", region: "North West" },
  { address: "Flat 12, Canary Wharf Tower, London", postcode: "E14 5AB", region: "London" },
  { address: "38 Broad Street, Lyme Regis", postcode: "DT7 3QD", region: "South West" },
  { address: "4 Deansgate, Bolton", postcode: "BL1 1HJ", region: "North West" },
  { address: "The Mill, Stroud", postcode: "GL5 1QG", region: "South West" },
  { address: "27 Northgate, Canterbury", postcode: "CT1 1BL", region: "South East" },
  { address: "Land adj. 5 Farm Lane, Tadcaster", postcode: "LS24 9NQ", region: "Yorkshire and the Humber" },
];

const propertyTypes = ["residential", "residential", "residential", "commercial", "land", "mixed", "residential", "residential"] as const;
const tenures = ["freehold", "leasehold", "freehold", "freehold", "leasehold", "share_of_freehold", "freehold"] as const;
const epcRatings = ["A", "B", "C", "D", "E", "F", "G", null] as const;
const floodRisks = ["low", "low", "low", "medium", "low", "high", "unknown", "low"] as const;

const descriptions = [
  "A well-presented three bedroom semi-detached property requiring modernisation throughout. Excellent potential for value uplift. Close to local amenities and transport links.",
  "Ground floor commercial unit with A1/A2 use class. Currently vacant and available with immediate possession. Prime high street location with strong footfall.",
  "An attractive period conversion flat in a sought-after location. The property benefits from high ceilings, sash windows, and a private balcony overlooking communal gardens.",
  "A substantial detached house set in generous grounds. Five bedrooms, three reception rooms. In need of refurbishment, offering significant scope for extension (STPP).",
  "Development opportunity — a plot of land with outline planning permission for two detached dwellings. Services believed available at the boundary. Level site with road frontage.",
  "A mixed-use investment comprising a ground floor retail unit with two self-contained flats above. All three units are let on ASTs, producing a combined rent of £24,000 pa.",
  "Former Methodist chapel with full planning consent for conversion to a four-bedroom residential dwelling. Grade II listed. Retains many original features including stained glass windows.",
  "A modern purpose-built one bedroom apartment in a popular development. Allocated parking space. Currently tenanted at £750 pcm. Suitable for buy-to-let investors.",
  "End of terrace Victorian house in a conservation area. Three bedrooms, rear garden. Requires cosmetic updating but structurally sound. Chain free.",
  "Light industrial workshop with ancillary office space. Approx 2,500 sqft. Secure yard with gated access. Suitable for various B1/B2 uses.",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals: number = 2): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function generateFutureDate(minDays: number, maxDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + randomInt(minDays, maxDays));
  return date.toISOString().split("T")[0];
}

const riskFlagTypes = [
  { type: "short_lease", severity: "high" as const, description: "Lease has fewer than 80 years remaining" },
  { type: "restrictive_covenant", severity: "medium" as const, description: "Restrictive covenants identified in title" },
  { type: "missing_searches", severity: "high" as const, description: "Environmental or local authority searches not provided" },
  { type: "title_defect", severity: "critical" as const, description: "Defect identified in title registration" },
  { type: "flying_freehold", severity: "medium" as const, description: "Part of the property overhangs neighbouring land" },
  { type: "unknown_tenure", severity: "medium" as const, description: "Tenure could not be confirmed from available documents" },
  { type: "japanese_knotweed", severity: "high" as const, description: "Japanese knotweed identified within 7m of the property" },
  { type: "cladding_issues", severity: "critical" as const, description: "External cladding requires fire safety assessment" },
  { type: "section_20_notice", severity: "medium" as const, description: "Section 20 notice served for major works" },
  { type: "flood_zone", severity: "high" as const, description: "Property located within Flood Zone 2 or 3" },
];

export function generateMockLots(): {
  lots: Omit<Lot, "id">[];
  analyses: Omit<LotAiAnalysis, "id" | "lot_id">[];
  comparables: Omit<Comparable, "id" | "lot_id">[];
} {
  const lots: Omit<Lot, "id">[] = [];
  const analyses: Omit<LotAiAnalysis, "id" | "lot_id">[] = [];
  const comparables: Omit<Comparable, "id" | "lot_id">[] = [];

  for (let i = 0; i < 50; i++) {
    const addr = ukAddresses[i];
    const propType = propertyTypes[i % propertyTypes.length];
    const tenure = tenures[i % tenures.length];
    const guidePriceLow = randomInt(5, 80) * 10000;
    const guidePriceHigh = guidePriceLow + randomInt(0, 5) * 10000;
    const auctionHouse = auctionHouses[i % 3];
    const bedrooms = propType === "residential" ? randomInt(1, 5) : null;
    const bathrooms = propType === "residential" ? randomInt(1, 3) : null;
    const sqft = propType !== "land" ? randomInt(400, 3000) : null;

    lots.push({
      auction_house_id: auctionHouse.slug,
      lot_number: `${randomInt(1, 200)}`,
      title: `${propType === "land" ? "Land" : propType === "commercial" ? "Commercial Unit" : bedrooms + " Bedroom " + (tenure === "leasehold" ? "Flat" : "House")}, ${addr.address.split(",")[0]}`,
      address: addr.address,
      postcode: addr.postcode,
      region: addr.region,
      property_type: propType,
      tenure: tenure,
      guide_price_low: guidePriceLow,
      guide_price_high: guidePriceHigh,
      reserve_estimate: Math.random() > 0.5 ? guidePriceLow + randomInt(5000, 20000) : null,
      bedrooms,
      bathrooms,
      sqft,
      sqm: sqft ? Math.round(sqft * 0.0929) : null,
      epc_rating: epcRatings[i % epcRatings.length],
      epc_expiry: Math.random() > 0.3 ? generateFutureDate(30, 3650) : null,
      auction_date: generateFutureDate(1, 45),
      auction_house_name: auctionHouse.name,
      auction_url: `${auctionHouse.base_url}/auctions`,
      lot_url: `${auctionHouse.base_url}/lot/${randomInt(10000, 99999)}`,
      legal_pack_url: Math.random() > 0.4 ? `${auctionHouse.base_url}/legal-packs/${randomInt(10000, 99999)}.pdf` : null,
      legal_pack_status: Math.random() > 0.6 ? "received" : Math.random() > 0.3 ? "pending" : "requested",
      images: [
        `https://placehold.co/800x600/1A1A15/EF9F27?text=Lot+${i + 1}`,
        `https://placehold.co/800x600/141410/8A8777?text=Interior`,
        `https://placehold.co/800x600/141410/8A8777?text=Garden`,
      ],
      description: descriptions[i % descriptions.length],
      raw_html: null,
      flood_risk: floodRisks[i % floodRisks.length],
      planning_flags: Math.random() > 0.7 ? { permitted_development: true } : null,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    const dealScore = randomInt(15, 95);
    const riskLevel = dealScore >= 70 ? "low" : dealScore >= 40 ? "medium" : "high";
    const numFlags = riskLevel === "low" ? randomInt(0, 1) : riskLevel === "medium" ? randomInt(1, 3) : randomInt(2, 5);
    const selectedFlags = [...riskFlagTypes].sort(() => Math.random() - 0.5).slice(0, numFlags);

    analyses.push({
      deal_score: dealScore,
      yield_estimate: propType !== "land" ? randomFloat(3.5, 12.0) : null,
      gdv_estimate: propType === "land" || Math.random() > 0.6 ? randomInt(15, 120) * 10000 : null,
      risk_level: riskLevel as "low" | "medium" | "high",
      risk_flags: selectedFlags,
      legal_summary: lots[i].legal_pack_status === "received"
        ? "The legal pack contains a standard set of documents including title register, title plan, property information form, and local authority search results. No major issues identified. The property has good and marketable title."
        : null,
      title_issues: selectedFlags.filter((f) => f.type === "title_defect").map((f) => ({ type: f.type, description: f.description, severity: f.severity })),
      covenant_flags: selectedFlags.some((f) => f.type === "restrictive_covenant") ? { count: 1, details: "No building without consent" } : null,
      lease_years_remaining: tenure === "leasehold" ? randomInt(60, 950) : null,
      comparable_avg_price: guidePriceLow * randomFloat(0.8, 1.3),
      comparable_avg_yield: propType !== "land" ? randomFloat(4.0, 9.0) : null,
      recommendation: dealScore >= 70
        ? "Strong buy opportunity. The property is well-priced relative to comparable sales in the area. Low risk profile with good rental demand fundamentals."
        : dealScore >= 40
          ? "Moderate opportunity. Some due diligence items to address. Consider engaging a surveyor before bidding. Price is broadly in line with market."
          : "Approach with caution. Multiple risk flags identified. The guide price does not adequately compensate for the risk profile. Further investigation required.",
      raw_claude_response: null,
      model_version: "claude-sonnet-4-20250514",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    for (let j = 0; j < randomInt(2, 5); j++) {
      const compPrice = guidePriceLow * randomFloat(0.7, 1.4);
      const compSqft = sqft ? sqft + randomInt(-200, 200) : randomInt(400, 2000);
      comparables.push({
        address: `${randomInt(1, 99)} ${["High Street", "Church Lane", "Station Road", "Mill Lane", "Park Avenue"][randomInt(0, 4)]}, ${addr.postcode.split(" ")[0]}`,
        postcode: addr.postcode,
        sold_price: Math.round(compPrice),
        sold_date: new Date(Date.now() - randomInt(30, 730) * 86400000).toISOString().split("T")[0],
        property_type: propType,
        sqft: compSqft,
        price_per_sqft: Math.round(compPrice / compSqft),
        source: ["land_registry", "rightmove_est", "zoopla_est"][randomInt(0, 2)] as "land_registry" | "rightmove_est" | "zoopla_est",
        distance_miles: randomFloat(0.1, 2.5),
        created_at: new Date().toISOString(),
      });
    }
  }

  return { lots, analyses, comparables };
}

export { auctionHouses };
