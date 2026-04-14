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

async function isAdmin(userId) {
  const user = await User.findById(userId);
  if (!user) return false;
  
  const targetEmail = 'shashank8808108802@gmail.com'.toLowerCase();
  const userEmail = (user.email || '').toLowerCase().trim();
  const envAdmin = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  
  if ((envAdmin && userEmail === envAdmin) || userEmail === targetEmail) {
    if (!user.isAdmin) {
      user.isAdmin = true;
      await user.save();
    }
    return true;
  }
  
  return user.isAdmin === true;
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
    
    const admin = await isAdmin(decoded.userId);
    if (!admin) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }
    
    const { userId, action } = await request.json();
    
    if (!userId || !action) {
      return NextResponse.json(
        { error: 'User ID and action are required' },
        { status: 400 }
      );
    }
    
    // Update user premium status
    const updateData = {};
    
    if (action === 'approve') {
      updateData.isPremium = true;
      updateData.premiumApprovedAt = new Date();
      updateData.requestedPremium = false;
    } else if (action === 'reject') {
      updateData.requestedPremium = false;
      updateData.premiumRejectedAt = new Date();
    } else if (action === 'revoke') {
      updateData.isPremium = false;
      updateData.premiumRevokedAt = new Date();
    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }
    
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    );
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: `User premium ${action}d successfully`,
      user: {
        id: user._id,
        email: user.email,
        isPremium: user.isPremium
      }
    });
    
  } catch (error) {
    console.error('Premium management error:', error);
    return NextResponse.json(
      { error: 'Failed to manage premium status' },
      { status: 500 }
    );
  }
}
