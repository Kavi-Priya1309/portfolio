import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Health Check API Route Handler
 * Verifies backend application status and database connectivity.
 * @returns {NextResponse} JSON status response (HTTP 200 or HTTP 500).
 */
export async function GET() {
  try {
    const mongooseInstance = await connectToDatabase();
    const isConnected = mongooseInstance.connection.readyState === 1;

    if (!isConnected) {
      return NextResponse.json(
        { success: false, database: 'disconnected' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, database: 'connected' },
      { status: 200 }
    );
  } catch (error) {
    // Return generic error structure without exposing connection string, passwords or traces
    return NextResponse.json(
      { success: false, database: 'disconnected' },
      { status: 500 }
    );
  }
}

