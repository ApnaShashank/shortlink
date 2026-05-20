import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';

export async function GET(request) {
  try {
    await dbConnect();
    
    // Dynamically resolve base URL
    let baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl || baseUrl.trim() === '' || baseUrl.trim() === 'shorteen') {
      const host = request.headers.get('host') || 'shorteen.vercel.app';
      const protocol = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
      baseUrl = `${protocol}://${host}`;
    } else {
      baseUrl = baseUrl.trim();
      if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
        baseUrl = `https://${baseUrl}`;
      }
    }
    
    const urls = await URL.find().sort({ createdAt: -1 });
    
    return NextResponse.json({
      count: urls.length,
      urls: urls.map(url => ({
        id: url._id,
        shortCode: url.shortCode,
        shortUrl: `${baseUrl}/${url.shortCode}`,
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
