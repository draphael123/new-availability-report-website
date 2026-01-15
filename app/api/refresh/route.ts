import { NextResponse } from "next/server";

/**
 * API Route: /api/refresh
 * 
 * This endpoint is called by Vercel Cron to refresh data.
 * Scheduled to run at 8:30 AM UTC (3:30 AM ET) daily.
 * 
 * You can also call this manually to trigger a refresh:
 * curl -X POST https://your-domain.vercel.app/api/refresh
 */

export async function GET() {
  return handleRefresh();
}

export async function POST() {
  return handleRefresh();
}

async function handleRefresh() {
  try {
    // In a production setup, this would:
    // 1. Fetch latest data from Google Sheets
    // 2. Store in a database or update cached files
    // 3. Trigger revalidation of pages
    
    const timestamp = new Date().toISOString();
    
    console.log(`[${timestamp}] Data refresh triggered`);
    
    // For now, just return success
    // In production, implement actual data fetching here
    return NextResponse.json({
      success: true,
      message: "Refresh triggered",
      timestamp,
    });
  } catch (error) {
    console.error("Refresh error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Refresh failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

