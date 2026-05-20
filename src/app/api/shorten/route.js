import { NextResponse } from 'next/server';
import shortid from 'shortid';
import QRCode from 'qrcode';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';
import { verifyToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await dbConnect();
    
    // Check for authentication
    const authHeader = request.headers.get('Authorization');
    let userId = null;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = verifyToken(token);
      if (decoded && decoded.userId) {
        userId = decoded.userId;
      }
    }
    
    const { originalUrl, customAlias } = await request.json();
    
    // Validation
    if (!originalUrl) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }
    
    // URL format check
    if (!originalUrl.startsWith('http://') && !originalUrl.startsWith('https://')) {
      return NextResponse.json(
        { error: 'URL must start with http:// or https://' },
        { status: 400 }
      );
    }
    
    // Generate short code
    let shortCode;
    if (customAlias) {
      // Check if custom alias is available
      const existingURL = await URL.findOne({ shortCode: customAlias });
      if (existingURL) {
        return NextResponse.json(
          { error: 'Custom alias already taken' },
          { status: 400 }
        );
      }
      shortCode = customAlias;
    } else {
      shortCode = shortid.generate().substring(0, 6);
    }
    
    // Generate QR Code
    let qrCode = '';
    try {
      qrCode = await QRCode.toDataURL(originalUrl);
    } catch (qrError) {
      console.log('QR Code generation skipped');
    }
    
    // Create URL record
    const urlData = {
      originalUrl,
      shortCode,
      customAlias: customAlias || null,
      qrCode
    };

    // Attach userId if user is logged in
    if (userId) {
      urlData.userId = userId;
    }

    const url = new URL(urlData);
    await url.save();
    
    console.log(`🔗 URL Created: ${shortCode} -> ${originalUrl} ${userId ? `(User: ${userId})` : '(Guest)'}`);
    
    // Use the custom short domain if set, otherwise fallback to the current dynamic origin (host) of the request
    let shortDomain = process.env.CUSTOM_SHORT_DOMAIN;
    
    if (!shortDomain || shortDomain.trim() === '' || shortDomain.trim() === 'shorteen') {
      const host = request.headers.get('host') || 'shorteen.vercel.app';
      const protocol = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
      shortDomain = `${protocol}://${host}`;
    } else {
      shortDomain = shortDomain.trim();
      if (!shortDomain.startsWith('http://') && !shortDomain.startsWith('https://')) {
        shortDomain = `https://${shortDomain}`;
      }
    }
    
    const shortUrl = `${shortDomain}/${shortCode}`;
    
    return NextResponse.json({
      success: true,
      message: 'URL shortened successfully',
      shortUrl,
      shortCode,
      qrCode,
      originalUrl: originalUrl.substring(0, 100) + '...',
      createdAt: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Shorten error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to shorten URL',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
