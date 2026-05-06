/**
 * External API Clients
 *
 * Integrations with UK government and property data APIs:
 * - MHCLG EPC API (Energy Performance Certificates)
 * - Environment Agency Flood Monitoring API
 * - Land Registry Price Paid API
 */

export interface EPCData {
  rating: string;
  expiry: string;
  current_energy_efficiency: number;
  potential_energy_efficiency: number;
}

export interface FloodRiskData {
  risk_level: "low" | "medium" | "high" | "very_high" | "unknown";
  flood_zone: string;
  river_risk: boolean;
  surface_water_risk: boolean;
}

export interface LandRegistryComparable {
  address: string;
  postcode: string;
  price: number;
  date: string;
  property_type: string;
}

/**
 * Fetch EPC data for a property by postcode.
 * API: https://api.epb-register.service.gov.uk
 */
export async function fetchEPCData(postcode: string): Promise<EPCData | null> {
  try {
    // Production:
    // const response = await fetch(
    //   `https://epc.opendatacommunities.org/api/v1/domestic/search?postcode=${encodeURIComponent(postcode)}`,
    //   { headers: { Authorization: `Basic ${Buffer.from(process.env.EPC_API_KEY + ':').toString('base64')}` } }
    // );

    console.log(`[EPC API] Fetching data for ${postcode} (stub)`);
    return null;
  } catch (error) {
    console.error("[EPC API] Error:", error);
    return null;
  }
}

/**
 * Fetch flood risk data for a location.
 * API: https://environment.data.gov.uk/flood-monitoring
 */
export async function fetchFloodRisk(
  postcode: string
): Promise<FloodRiskData | null> {
  try {
    // Production:
    // Convert postcode to lat/long, then query:
    // const response = await fetch(
    //   `https://environment.data.gov.uk/flood-monitoring/id/floods?lat=${lat}&long=${lng}&dist=1`
    // );

    console.log(`[Flood API] Fetching data for ${postcode} (stub)`);
    return null;
  } catch (error) {
    console.error("[Flood API] Error:", error);
    return null;
  }
}

/**
 * Fetch comparable sold prices from Land Registry.
 * API: https://landregistry.data.gov.uk
 */
export async function fetchComparables(
  postcode: string
): Promise<LandRegistryComparable[]> {
  try {
    // Production:
    // const query = `
    //   PREFIX lrppi: <http://landregistry.data.gov.uk/def/ppi/>
    //   SELECT ?address ?amount ?date ?type WHERE {
    //     ?txn lrppi:pricePaid ?amount ;
    //          lrppi:transactionDate ?date ;
    //          lrppi:propertyAddress ?addr .
    //     ?addr lrppi:postcode "${postcode}" .
    //   } ORDER BY DESC(?date) LIMIT 20
    // `;
    // const response = await fetch(
    //   `https://landregistry.data.gov.uk/app/root/qonsole/query?query=${encodeURIComponent(query)}`
    // );

    console.log(`[Land Registry] Fetching comparables for ${postcode} (stub)`);
    return [];
  } catch (error) {
    console.error("[Land Registry] Error:", error);
    return [];
  }
}
