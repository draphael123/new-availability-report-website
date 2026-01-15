/**
 * Google Sheets API Integration
 * 
 * This module provides functions to fetch data from Google Sheets.
 * 
 * Setup:
 * 1. Go to Google Cloud Console
 * 2. Enable Google Sheets API
 * 3. Create an API key (for read-only public sheets)
 *    OR create a service account (for private sheets)
 * 4. Add the API key to your environment variables
 * 
 * Environment Variables:
 * - GOOGLE_SHEETS_API_KEY: Your API key
 * - GOOGLE_SHEET_ID: The sheet ID (from the URL)
 */

import { AvailabilityEntry, AvailabilityData } from "./types";

const SHEET_ID = process.env.GOOGLE_SHEET_ID || "1vOXJEegJHJizatcXErv_dOLuWCiz_z8fGZasSDde2tc";
const API_KEY = process.env.GOOGLE_SHEETS_API_KEY;

interface SheetRow {
  category: string;
  location: string;
  name: string;
  url: string;
  daysOut: string;
  score: string;
  change: string;
  firstAvailable: string;
  scrapedAt: string;
}

/**
 * Fetch data from Google Sheets API
 */
export async function fetchFromGoogleSheets(
  sheetName: string = "Results"
): Promise<SheetRow[] | null> {
  if (!API_KEY) {
    console.warn("GOOGLE_SHEETS_API_KEY not set, using static data");
    return null;
  }

  try {
    const range = `${sheetName}!A2:K100`;
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`;
    
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Sheets API error: ${response.status}`);
    }

    const data = await response.json();
    const rows = data.values || [];

    return rows.map((row: string[]) => ({
      category: row[0] || "",
      location: row[1] || "",
      name: row[2] || "",
      url: row[3] || "",
      daysOut: row[4] || "0",
      score: row[5] || "0",
      change: row[6] || "stable",
      firstAvailable: row[7] || "",
      scrapedAt: row[8] || "",
    }));
  } catch (error) {
    console.error("Error fetching from Google Sheets:", error);
    return null;
  }
}

/**
 * Parse raw sheet data into AvailabilityEntry format
 */
export function parseSheetRow(row: SheetRow, index: number): AvailabilityEntry {
  // Extract numeric days from strings like "✅ 1" or "⚡ 5"
  const daysMatch = row.daysOut.match(/\d+/);
  const daysOut = daysMatch ? parseInt(daysMatch[0]) : 0;

  // Normalize change values
  let change: "improved" | "stable" | "worsened" = "stable";
  const changeLower = row.change.toLowerCase();
  if (changeLower.includes("improved") || changeLower.includes("better")) {
    change = "improved";
  } else if (changeLower.includes("worsened") || changeLower.includes("worse")) {
    change = "worsened";
  }

  // Generate ID
  const id = row.category === "Provider"
    ? `provider-${row.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`
    : `${row.category.toLowerCase()}-${row.location.toLowerCase().replace(/[^a-z0-9]/g, "-").substring(0, 2)}`;

  return {
    id,
    category: row.category as "HRT" | "TRT" | "Provider",
    location: row.location,
    name: row.name,
    url: row.url,
    daysOut,
    score: parseInt(row.score) || 50,
    change,
    firstAvailable: row.firstAvailable,
  };
}

/**
 * Fetch and parse availability data
 */
export async function getAvailabilityData(): Promise<AvailabilityData | null> {
  const rows = await fetchFromGoogleSheets();
  
  if (!rows || rows.length === 0) {
    return null;
  }

  const locations = rows
    .filter(row => row.category && row.name)
    .map((row, index) => parseSheetRow(row, index));

  const daysOutValues = locations.map(l => l.daysOut);
  const avgDaysOut = daysOutValues.reduce((a, b) => a + b, 0) / daysOutValues.length;

  return {
    lastUpdated: new Date().toISOString(),
    summary: {
      total: locations.length,
      successRate: 100,
      averageDaysOut: Math.round(avgDaysOut * 10) / 10,
      bestDays: Math.min(...daysOutValues),
      worstDays: Math.max(...daysOutValues),
      immediateAvailability: locations.filter(l => l.daysOut <= 3).length,
    },
    locations,
  };
}

/**
 * Get list of available sheet tabs (Results sheets)
 */
export async function getSheetTabs(): Promise<string[] | null> {
  if (!API_KEY) {
    return null;
  }

  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}?key=${API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Sheets API error: ${response.status}`);
    }

    const data = await response.json();
    const sheets = data.sheets || [];
    
    return sheets
      .map((sheet: { properties: { title: string } }) => sheet.properties.title)
      .filter((title: string) => title.startsWith("Results"));
  } catch (error) {
    console.error("Error fetching sheet tabs:", error);
    return null;
  }
}

