import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: false }, // User name, optional for backward compatibility
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  isPremium: { type: Boolean, default: false },
  isAdmin: { type: Boolean, default: false }, // Admin role
  requestedPremium: { type: Boolean, default: false }, // Premium request pending
  requestedPremiumAt: { type: Date }, // When premium was requested
  premiumApprovedAt: { type: Date }, // When premium was approved
  premiumRejectedAt: { type: Date }, // When premium was rejected
  premiumRevokedAt: { type: Date }, // When premium was revoked
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
