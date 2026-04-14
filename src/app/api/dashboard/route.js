import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';
import { verifyToken } from '@/lib/auth';

export async function GET(request) {
  try {
    await dbConnect();
    
    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    // Get user's URLs
    const urls = await URL.find({ userId: decoded.userId }).sort({ createdAt: -1 });
    
    // Calculate total clicks
    const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);
    
    return NextResponse.json({
      user: {
        id: decoded.userId,
        email: decoded.email
      },
      totalUrls: urls.length,
      totalClicks,
      urls: urls.map(url => ({
        _id: url._id,
        shortCode: url.shortCode,
        originalUrl: url.originalUrl,
        clicks: url.clicks,
        createdAt: url.createdAt
      }))
    });
    
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
