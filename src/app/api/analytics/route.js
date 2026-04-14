import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import URL from '@/models/URL';
import User from '@/models/User';
import { verifyToken } from '@/lib/auth';

// Helper function to get auth headers
function getAuthFromHeader(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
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
    
    // Get user to check premium status
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Basic analytics for all users
    const totalUrls = await URL.countDocuments({ userId: user._id });
    const totalClicksResult = await URL.aggregate([
      { $match: { userId: user._id } },
      { $group: { _id: null, totalClicks: { $sum: '$clicks' } } }
    ]);
    const totalClicks = totalClicksResult[0]?.totalClicks || 0;
    
    // Premium analytics - Real-time data
    let premiumAnalytics = {};
    
    if (user.isPremium) {
      // Last 7 days analytics
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      
      // Clicks per day for last 7 days
      const clicksPerDay = await URL.aggregate([
        { 
          $match: { 
            userId: user._id,
            createdAt: { $gte: sevenDaysAgo }
          } 
        },
        {
          $group: {
            _id: {
              date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }
            },
            clicks: { $sum: '$clicks' },
            urls: { $sum: 1 }
          }
        },
        { $sort: { '_id.date': 1 } }
      ]);
      
      // Top performing URLs
      const topUrls = await URL.find({ userId: user._id })
        .sort({ clicks: -1 })
        .limit(5)
        .select('shortCode originalUrl clicks createdAt');
      
      // Recent activity (last 24 hours)
      const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const recentClicks = await URL.aggregate([
        { 
          $match: { 
            userId: user._id,
            lastClickedAt: { $gte: twentyFourHoursAgo }
          } 
        },
        {
          $group: {
            _id: {
              hour: { $hour: '$lastClickedAt' }
            },
            clicks: { $sum: '$clicks' }
          }
        },
        { $sort: { '_id.hour': -1 } }
      ]);
      
      // Geographic distribution (if you collect this data)
      const deviceStats = await URL.aggregate([
        { $match: { userId: user._id } },
        {
          $group: {
            _id: '$deviceType',
            count: { $sum: 1 }
          }
        }
      ]);
      
      premiumAnalytics = {
        isPremium: true,
        clicksPerDay,
        topUrls,
        recentClicks: recentClicks.slice(0, 24),
        deviceStats,
        growthRate: calculateGrowthRate(clicksPerDay)
      };
    }
    
    return NextResponse.json({
      success: true,
      data: {
        totalUrls,
        totalClicks,
        accountStatus: user.isPremium ? 'Premium' : 'Free',
        ...premiumAnalytics
      }
    });
    
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}

// Helper function to calculate growth rate
function calculateGrowthRate(data) {
  if (data.length < 2) return 0;
  
  const sorted = [...data].sort((a, b) => 
    new Date(a._id.date) - new Date(b._id.date)
  );
  
  const firstHalf = sorted.slice(0, Math.floor(sorted.length / 2));
  const secondHalf = sorted.slice(Math.floor(sorted.length / 2));
  
  const firstAvg = firstHalf.reduce((sum, d) => sum + d.clicks, 0) / firstHalf.length || 0;
  const secondAvg = secondHalf.reduce((sum, d) => sum + d.clicks, 0) / secondHalf.length || 0;
  
  if (firstAvg === 0) return secondAvg > 0 ? 100 : 0;
  
  return Math.round(((secondAvg - firstAvg) / firstAvg) * 100);
}
