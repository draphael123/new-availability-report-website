import { NextResponse } from "next/server";
import availabilityData from "@/data/availability.json";
import { getAvailabilityData } from "@/lib/sheets";

/**
 * API Route: /api/availability
 * 
 * Returns the current availability data.
 * If Google Sheets API is configured, fetches fresh data.
 * Otherwise, returns static JSON data.
 */

export async function GET() {
  try {
    // Try to fetch from Google Sheets
    const liveData = await getAvailabilityData();
    
    if (liveData) {
      return NextResponse.json(liveData, {
        headers: {
          "Cache-Control": "s-maxage=3600, stale-while-revalidate",
        },
      });
    }
    
    // Fall back to static data
    return NextResponse.json(availabilityData, {
      headers: {
        "Cache-Control": "s-maxage=3600, stale-while-revalidate",
      },
    });
  } catch (error) {
    console.error("API error:", error);
    
    // Return static data on error
    return NextResponse.json(availabilityData);
  }
}

