import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-123';
const JWT_EXPIRATION = '7d'; // Token expires in 7 days

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { 
    expiresIn: JWT_EXPIRATION,
    issuer: 'Shorteen',
    audience: 'Shorteen-User'
  });
}

export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: 'Shorteen',
      audience: 'Shorteen-User'
    });
    
    // Additional security checks
    if (!decoded.userId || !decoded.email) {
      return null;
    }
    
    return decoded;
  } catch (error) {
    console.error('Token verification failed:', error.message);
    return null;
  }
}

// Rate limiting helper - track login attempts
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export function checkRateLimit(ip) {
  const now = Date.now();
  const userAttempts = loginAttempts.get(ip) || [];
  
  // Remove old attempts outside window
  const recentAttempts = userAttempts.filter(time => now - time < WINDOW_MS);
  
  if (recentAttempts.length >= MAX_ATTEMPTS) {
    return false; // Rate limited
  }
  
  recentAttempts.push(now);
  loginAttempts.set(ip, recentAttempts);
  return true;
}

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, attempts] of loginAttempts.entries()) {
    const recentAttempts = attempts.filter(time => now - time < WINDOW_MS);
    if (recentAttempts.length === 0) {
      loginAttempts.delete(ip);
    } else {
      loginAttempts.set(ip, recentAttempts);
    }
  }
}, WINDOW_MS);
