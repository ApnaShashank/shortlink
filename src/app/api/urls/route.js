import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';

export async function GET() {
  try {
    await dbConnect();
    
    const urls = await URL.find().sort({ createdAt: -1 });
    
    return NextResponse.json({
      count: urls.length,
      urls: urls.map(url => ({
        id: url._id,
        shortCode: url.shortCode,
        shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/${url.shortCode}`,
        originalUrl: url.originalUrl.substring(0, 80) + (url.originalUrl.length > 80 ? '...' : ''),
        clicks: url.clicks,
        createdAt: url.createdAt
      }))
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
