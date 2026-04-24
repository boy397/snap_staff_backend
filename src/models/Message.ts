import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  message: string;
  sender: mongoose.Types.ObjectId;
  community: mongoose.Types.ObjectId | null; // null for global chat
  replyTo: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema: Schema = new Schema({
  message: { type: String, required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  community: { type: Schema.Types.ObjectId, ref: 'Community', default: null },
  replyTo: { type: Schema.Types.ObjectId, ref: 'Message', default: null },
}, { timestamps: true });

export default mongoose.model<IMessage>('Message', MessageSchema);
