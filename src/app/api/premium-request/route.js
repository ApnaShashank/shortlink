import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';

function getAuthFromHeader(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

export async function POST(request) {
  try {
    await dbConnect();
    
    const token = getAuthFromHeader(request);
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    // Update user to request premium
    const user = await User.findByIdAndUpdate(
      decoded.userId,
      { 
        $set: { 
          requestedPremium: true,
          requestedPremiumAt: new Date()
        }
      },
      { new: true }
    );
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    if (user.isPremium) {
      return NextResponse.json(
        { error: 'User already has premium access' },
        { status: 400 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Premium request submitted successfully. Please wait for admin approval.',
      data: {
        requestedPremium: user.requestedPremium,
        requestedAt: user.requestedPremiumAt
      }
    });
    
  } catch (error) {
    console.error('Premium request error:', error);
    return NextResponse.json(
      { error: 'Failed to submit premium request' },
      { status: 500 }
    );
  }
}
