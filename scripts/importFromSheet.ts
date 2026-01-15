/**
 * Data Import Script for Google Sheets
 * 
 * This script provides utilities to import historical data from Google Sheets
 * into the historicalSnapshots.json format.
 * 
 * USAGE:
 * 1. Export each "Results" tab from Google Sheets as CSV
 * 2. Place CSV files in a folder (e.g., ./imports/)
 * 3. Run: npx ts-node scripts/importFromSheet.ts
 * 
 * Or manually copy data using the parseSheetData function below.
 */

import * as fs from 'fs';
import * as path from 'path';

interface RawSheetRow {
  category: string;
  location: string;
  name: string;
  url: string;
  daysOut: number;
  score: number;
  change: string;
  firstAvailable: string;
  scrapedAt: string;
}

interface DailySnapshot {
  date: string;
  scrapedAt: string;
  summary: {
    total: number;
    successRate: number;
    averageDaysOut: number;
    bestDays: number;
    worstDays: number;
    immediateCount: number;
    soonCount: number;
    delayedCount: number;
  };
  changes: {
    improved: number;
    stable: number;
    worsened: number;
  };
  locations: {
    id: string;
    category: string;
    name: string;
    location: string;
    daysOut: number;
    score: number;
    change: string;
    firstAvailable: string;
  }[];
}

/**
 * Parse raw sheet data into a DailySnapshot
 */
export function parseSheetData(rows: RawSheetRow[], dateStr: string, scrapedAt: string): DailySnapshot {
  const locations = rows.map(row => ({
    id: generateId(row.category, row.name, row.location),
    category: row.category,
    name: row.name,
    location: row.location || '',
    daysOut: row.daysOut,
    score: row.score,
    change: normalizeChange(row.change),
    firstAvailable: row.firstAvailable,
  }));

  const daysOutValues = locations.map(l => l.daysOut);
  const avgDaysOut = daysOutValues.reduce((a, b) => a + b, 0) / daysOutValues.length;

  return {
    date: dateStr,
    scrapedAt: scrapedAt,
    summary: {
      total: locations.length,
      successRate: 100,
      averageDaysOut: Math.round(avgDaysOut * 10) / 10,
      bestDays: Math.min(...daysOutValues),
      worstDays: Math.max(...daysOutValues),
      immediateCount: locations.filter(l => l.daysOut <= 3).length,
      soonCount: locations.filter(l => l.daysOut > 3 && l.daysOut <= 7).length,
      delayedCount: locations.filter(l => l.daysOut > 7).length,
    },
    changes: {
      improved: locations.filter(l => l.change === 'improved').length,
      stable: locations.filter(l => l.change === 'stable').length,
      worsened: locations.filter(l => l.change === 'worsened').length,
    },
    locations,
  };
}

/**
 * Generate a consistent ID from category, name, and location
 */
function generateId(category: string, name: string, location: string): string {
  const base = category.toLowerCase();
  if (category === 'Provider') {
    return `provider-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
  }
  return `${base}-${location.toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 2)}`;
}

/**
 * Normalize change values from various formats
 */
function normalizeChange(change: string): string {
  const lower = change.toLowerCase();
  if (lower.includes('improved') || lower.includes('better')) return 'improved';
  if (lower.includes('worsened') || lower.includes('worse')) return 'worsened';
  return 'stable';
}

/**
 * Parse CSV content into rows
 */
export function parseCSV(csvContent: string): RawSheetRow[] {
  const lines = csvContent.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  return lines.slice(1).map(line => {
    const values = parseCSVLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, i) => {
      row[header] = values[i] || '';
    });
    
    return {
      category: row['category'] || '',
      location: row['location'] || '',
      name: row['name'] || '',
      url: row['url'] || '',
      daysOut: parseInt(row['days out']?.replace(/[^0-9]/g, '') || '0'),
      score: parseInt(row['availability score'] || row['score'] || '0'),
      change: row['change'] || 'stable',
      firstAvailable: row['first available'] || '',
      scrapedAt: row['scraped at'] || '',
    };
  }).filter(row => row.category && row.name);
}

/**
 * Parse a CSV line handling quoted values
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (const char of line) {
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Build location history from multiple snapshots
 */
export function buildLocationHistory(snapshots: DailySnapshot[]): Record<string, {
  name: string;
  category: string;
  history: { date: string; daysOut: number; change: string }[];
}> {
  const history: Record<string, {
    name: string;
    category: string;
    history: { date: string; daysOut: number; change: string }[];
  }> = {};

  // Sort snapshots by date
  const sorted = [...snapshots].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  for (const snapshot of sorted) {
    for (const loc of snapshot.locations) {
      if (!history[loc.id]) {
        history[loc.id] = {
          name: loc.name,
          category: loc.category,
          history: [],
        };
      }
      history[loc.id].history.push({
        date: snapshot.date,
        daysOut: loc.daysOut,
        change: loc.change,
      });
    }
  }

  return history;
}

/**
 * Main import function - reads CSV files from a directory
 */
async function importFromDirectory(dirPath: string): Promise<void> {
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.csv'));
  const snapshots: DailySnapshot[] = [];

  for (const file of files) {
    const filePath = path.join(dirPath, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const rows = parseCSV(content);
    
    // Extract date from filename (e.g., "Results 01-09-2026 03:15:46 EST.csv")
    const dateMatch = file.match(/(\d{2})-(\d{2})-(\d{4})/);
    if (dateMatch) {
      const [, month, day, year] = dateMatch;
      const dateStr = `${year}-${month}-${day}`;
      const scrapedAt = rows[0]?.scrapedAt || `${dateStr}T03:15:00-05:00`;
      
      const snapshot = parseSheetData(rows, dateStr, scrapedAt);
      snapshots.push(snapshot);
      console.log(`Imported ${file}: ${snapshot.summary.total} locations`);
    }
  }

  // Build the full historical data structure
  const locationHistory = buildLocationHistory(snapshots);
  
  const output = {
    lastUpdated: new Date().toISOString(),
    snapshots: snapshots.sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    ),
    locationHistory,
  };

  // Write to file
  const outputPath = path.join(__dirname, '../data/historicalSnapshots.json');
  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  console.log(`\nWrote ${snapshots.length} snapshots to ${outputPath}`);
}

// Run if called directly
if (require.main === module) {
  const importDir = process.argv[2] || './imports';
  if (fs.existsSync(importDir)) {
    importFromDirectory(importDir).catch(console.error);
  } else {
    console.log(`
Usage: npx ts-node scripts/importFromSheet.ts [import-directory]

To import data:
1. Export each "Results" tab from Google Sheets as CSV
2. Save files to a directory (default: ./imports/)
3. Run this script

Example:
  npx ts-node scripts/importFromSheet.ts ./my-exports/
    `);
  }
}

