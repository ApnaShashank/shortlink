import { NextResponse } from 'next/server';
import mongoose from 'mongoose';

export async function GET() {
  const dbState = mongoose.connection.readyState;
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  
  return NextResponse.json({
    server: 'running',
    database: states[dbState] || 'unknown',
    timestamp: new Date().toISOString()
  });
}
