# Data Import Guide

This guide explains how to import historical data from your Google Sheet into the Fountain Availability Dashboard.

## Data Structure

The dashboard uses two main data files:

### 1. `data/availability.json` - Current Day Data
Contains the latest scrape data. Update this file when new data is available.

### 2. `data/historicalSnapshots.json` - Historical Data
Contains multiple days of historical snapshots for trend analysis.

```json
{
  "lastUpdated": "2026-01-15T03:16:16-05:00",
  "snapshots": [
    {
      "date": "2026-01-09",
      "scrapedAt": "2026-01-09T03:15:46-05:00",
      "summary": { ... },
      "changes": { ... },
      "locations": [ ... ]
    }
  ],
  "locationHistory": {
    "hrt-az": {
      "name": "HRT Arizona",
      "category": "HRT",
      "history": [
        { "date": "2026-01-09", "daysOut": 2, "change": "stable" }
      ]
    }
  }
}
```

## Import Methods

### Method 1: Manual CSV Export (Recommended)

1. **Export from Google Sheets**
   - Open your Google Sheet
   - Navigate to each "Results" tab (e.g., `Results 01-09-2026 03:15:46 EST`)
   - Go to **File → Download → Comma Separated Values (.csv)**
   - Save with the original tab name

2. **Place CSV files in the imports folder**
   ```
   fountain-availability/
   └── imports/
       ├── Results 01-09-2026.csv
       ├── Results 01-10-2026.csv
       └── ...
   ```

3. **Run the import script**
   ```bash
   cd fountain-availability
   npx ts-node scripts/importFromSheet.ts ./imports/
   ```

### Method 2: Manual JSON Update

If you prefer to manually update the data:

1. **Update `availability.json`** with today's data:
   - Copy data from the main sheet tab
   - Update the `lastUpdated` timestamp
   - Update each location's `daysOut`, `score`, `change`, etc.

2. **Add a new snapshot to `historicalSnapshots.json`**:
   ```json
   {
     "date": "2026-01-16",
     "scrapedAt": "2026-01-16T03:15:00-05:00",
     "summary": {
       "total": 76,
       "successRate": 100,
       "averageDaysOut": 2.1,
       "bestDays": 1,
       "worstDays": 8,
       "immediateCount": 60,
       "soonCount": 12,
       "delayedCount": 4
     },
     "changes": {
       "improved": 8,
       "stable": 65,
       "worsened": 3
     },
     "locations": []
   }
   ```

3. **Update `locationHistory`** for notable locations:
   ```json
   "hrt-az": {
     "history": [
       // ... existing entries
       { "date": "2026-01-16", "daysOut": 1, "change": "stable" }
     ]
   }
   ```

### Method 3: Google Apps Script (Automated)

For automatic daily exports, you can set up a Google Apps Script:

```javascript
function exportToDashboard() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet();
  const resultsSheet = sheet.getSheetByName('Results 01-15-2026 03:16:16 EST');
  
  // Get data
  const data = resultsSheet.getDataRange().getValues();
  
  // Convert to JSON format
  const locations = data.slice(2).map(row => ({
    category: row[0],
    location: row[1],
    name: row[2],
    url: row[3],
    daysOut: parseInt(row[4].toString().replace(/[^0-9]/g, '')),
    score: row[5],
    change: row[6].includes('Improved') ? 'improved' : 
            row[6].includes('Worsened') ? 'worsened' : 'stable',
    firstAvailable: row[7]
  }));
  
  // Log or send to webhook
  console.log(JSON.stringify(locations, null, 2));
}
```

## Google Sheet Tab Reference

Your sheet contains these tabs with historical data:

| Tab Name | Date | Type |
|----------|------|------|
| `Results 01-09-2026 03:15:46 EST` | Jan 9, 2026 | Daily scrape |
| `Results 01-10-2026 03:13:04 EST` | Jan 10, 2026 | Daily scrape |
| `Results 01-11-2026 03:13:24 EST` | Jan 11, 2026 | Daily scrape |
| `Results 01-12-2026 03:17:09 EST` | Jan 12, 2026 | Daily scrape |
| `Results 01-13-2026 03:15:42 EST` | Jan 13, 2026 | Daily scrape |
| `Results 01-14-2026 03:15:17 EST` | Jan 14, 2026 | Daily scrape |
| `Results 01-15-2026 03:16:16 EST` | Jan 15, 2026 | Daily scrape |
| `Weekly Summary` | - | Aggregated |
| `Daily Summary` | - | Aggregated |
| `Trends` | - | Analysis |
| `Week-over-Week` | - | Comparison |

## Data Fields Mapping

| Sheet Column | JSON Field | Notes |
|--------------|------------|-------|
| Category | `category` | HRT, TRT, or Provider |
| Location | `location` | State name (empty for providers) |
| Name | `name` | Display name |
| URL | `url` | OnceHub booking link |
| Days Out | `daysOut` | Number only (strip emoji) |
| Availability Score | `score` | 25, 50, or 75 |
| Change | `change` | improved/stable/worsened |
| First Available | `firstAvailable` | Date string |
| Scraped At | `scrapedAt` | ISO timestamp |

## Tips

- **Keep historical data lightweight**: Only store location details in `locations[]` if you need them for deep analysis. The summary stats are usually sufficient.
- **Track notable locations**: Add entries to `locationHistory` for locations that show significant changes over time.
- **Backup before importing**: Always backup your JSON files before running the import script.

## Sheet URL

Your Google Sheet: [Oncehub Availability Report](https://docs.google.com/spreadsheets/d/1vOXJEegJHJizatcXErv_dOLuWCiz_z8fGZasSDde2tc/edit?pli=1&gid=1018256130#gid=1018256130)

