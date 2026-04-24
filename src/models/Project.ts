import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  duration?: string;
  description?: string;
  type: string;
  progress: number;
  status: 'active' | 'pending' | 'completed' | string;
  tasks: number;
  completedTasks: number;
  priority: 'High' | 'Medium' | 'Low';
  members: {
    role: string;
    user: mongoose.Types.ObjectId;
  }[];
  communityId?: mongoose.Types.ObjectId;
  taskIds?: string[];
  gradient: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
  name: { type: String, required: true },
  duration: { type: String },
  description: { type: String },
  type: { type: String, required: true },
  progress: { type: Number, default: 0 },
  status: { type: String, default: 'active' },
  tasks: { type: Number, default: 0 },
  completedTasks: { type: Number, default: 0 },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  members: [{
    role: { type: String, default: 'Member' },
    user: { type: Schema.Types.ObjectId, ref: 'User' }
  }],
  communityId: { type: Schema.Types.ObjectId, ref: 'Community' },
  taskIds: [{ type: String }],
  gradient: { type: String }
}, { timestamps: true });

export default mongoose.model<IProject>('Project', ProjectSchema);
