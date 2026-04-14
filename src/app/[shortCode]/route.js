import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    
    // In Next.js 14+, params is a Promise
    const resolvedParams = await params;
    const shortCode = resolvedParams.shortCode;
    
    console.log('🔍 Looking for shortCode:', shortCode);
    
    if (!shortCode) {
      return NextResponse.json({
        error: 'Invalid short code',
        message: 'Short code is required'
      }, { status: 400 });
    }
    
    // Find the URL
    const url = await URL.findOne({ shortCode });
    
    if (!url) {
      return NextResponse.json({
        error: 'URL not found',
        message: `The short URL "${shortCode}" does not exist`,
        solution: 'Create it first using POST /api/shorten'
      }, { status: 404 });
    }
    
    // Update click count
    url.clicks += 1;
    await url.save();
    
    console.log(`↪️ Redirect: ${shortCode} -> ${url.originalUrl} (Total clicks: ${url.clicks})`);
    
    // Redirect to original URL
    return NextResponse.redirect(url.originalUrl);
    
  } catch (error) {
    console.error('Redirect error:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}
