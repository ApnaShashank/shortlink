import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, unique: true, required: true },
  customAlias: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  clicks: { type: Number, default: 0 },
  qrCode: String,
  createdAt: { type: Date, default: Date.now }
});

const URL = mongoose.models.URL || mongoose.model('URL', urlSchema);

export default URL;
