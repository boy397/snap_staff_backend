import mongoose, { Schema, Document } from 'mongoose';

export interface ICommunity extends Document {
  name: string;
  description: string;
  type: 'public' | 'private';
  members: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const CommunitySchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['public', 'private'], default: 'public' },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

export default mongoose.model<ICommunity>('Community', CommunitySchema);
