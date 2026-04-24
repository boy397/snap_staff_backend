import mongoose, { Schema, Document } from 'mongoose';

export interface IMilestone {
  label: string;
  completed: boolean;
}

export interface IDesignTemplate {
  name: string;
  url: string;
}

export interface IClient extends Document {
  name: string;
  email: string;
  industry: string;
  progress: number;
  status: string;
  projects: number;
  nextMeeting: string;
  avatar: string;
  assignedTo: string;
  description: string;
  milestones: IMilestone[];
  architecture: string;
  workflow: string[];
  designTemplates: IDesignTemplate[];
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  industry: { type: String, required: true },
  progress: { type: Number, default: 0 },
  status: { type: String, default: 'Active' },
  projects: { type: Number, default: 1 },
  nextMeeting: { type: String, default: 'TBD' },
  avatar: { type: String },
  assignedTo: { type: String },
  description: { type: String },
  milestones: [{
    label: { type: String },
    completed: { type: Boolean, default: false }
  }],
  architecture: { type: String },
  workflow: [{ type: String }],
  designTemplates: [{
    name: { type: String },
    url: { type: String }
  }]
}, { timestamps: true });

export default mongoose.model<IClient>('Client', ClientSchema);
