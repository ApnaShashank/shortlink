import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import URL from '@/models/URL';
import { verifyToken } from '@/lib/auth';

// Helper function to get auth headers
function getAuthFromHeader(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

// Check if user is admin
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

export async function GET(request) {
  try {
    await dbConnect();
    
    // Verify authentication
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
    
    // Check if admin
    const admin = await isAdmin(decoded.userId);
    if (!admin) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }
    
    // Get all users with their URL counts
    const users = await User.aggregate([
      {
        $lookup: {
          from: 'urls',
          localField: '_id',
          foreignField: 'userId',
          as: 'userUrls'
        }
      },
      {
        $addFields: {
          totalUrls: { $size: '$userUrls' },
          totalClicks: {
            $sum: '$userUrls.clicks'
          }
        }
      },
      {
        $project: {
          password: 0,
          userUrls: 0
        }
      },
      {
        $sort: { createdAt: -1 }
      }
    ]);
    
    // Get pending premium requests
    const pendingPremiumRequests = users.filter(u => u.isPremium === false && u.requestedPremium === true);
    
    // Get statistics
    const totalUsers = users.length;
    const premiumUsers = users.filter(u => u.isPremium === true).length;
    const freeUsers = totalUsers - premiumUsers;
    const totalUrlsAll = users.reduce((sum, u) => sum + u.totalUrls, 0);
    const totalClicksAll = users.reduce((sum, u) => sum + u.totalClicks, 0);
    
    return NextResponse.json({
      success: true,
      data: {
        users,
        stats: {
          totalUsers,
          premiumUsers,
          freeUsers,
          totalUrls: totalUrlsAll,
          totalClicks: totalClicksAll
        },
        pendingPremiumRequests: pendingPremiumRequests.map(u => ({
          userId: u._id,
          email: u.email,
          requestedAt: u.requestedPremiumAt
        }))
      }
    });
    
  } catch (error) {
    console.error('Admin dashboard error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admin dashboard' },
      { status: 500 }
    );
  }
}
