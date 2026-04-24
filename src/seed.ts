import mongoose from 'mongoose';
import User from './models/User';
import Client from './models/Client';
import Project from './models/Project';
import Community from './models/Community';
import Message from './models/Message';
import dotenv from 'dotenv';

dotenv.config();

const seedData = async () => {
  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is not defined');
    return;
  }

  await mongoose.connect(MONGODB_URI);

  // Clear existing data
  await User.deleteMany({});
  await Client.deleteMany({});
  await Project.deleteMany({});
  await Community.deleteMany({});
  await Message.deleteMany({});

  // Seed Users
  await User.create([
    { name: 'Admin User', email: 'admin@snapstaff.com', password: 'password123', role: 'admin' },
    { name: 'Alex Rivera', email: 'alex@snapstaff.com', password: 'password123', role: 'bde', isTeamLeader: true },
    { name: 'Sarah Chen', email: 'sarah@snapstaff.com', password: 'password123', role: 'bde', isTeamLeader: true },
  ]);

  // Seed Clients
  await Client.create([
    {
      name: "Acme Corp",
      email: "contact@acme.com",
      industry: "Manufacturing",
      progress: 85,
      status: "Active",
      projects: 3,
      nextMeeting: "Tomorrow, 10:00 AM",
      avatar: "AC",
      assignedTo: "Alex Rivera",
      description: "Full-scale ERP implementation for manufacturing plants.",
      milestones: [
        { label: "Initial Requirement Gathering", completed: true },
        { label: "System Architecture Design", completed: true },
        { label: "Backend Integration", completed: true },
        { label: "Frontend Dashboard Build", completed: false },
      ],
      architecture: "Next.js 14, Node.js, PostgreSQL, Redis",
      workflow: ["Discovery & Planning", "Design Phase", "Development Sprint 1-4", "UAT & Deployment"],
      designTemplates: [
        { name: "Main Dashboard UI", url: "https://figma.com/design/..." }
      ]
    },
    // Add more if needed
  ]);

  // Seed Projects
  await Project.create([
    {
      name: "SnapStaff Website",
      description: "Building the main marketing site with Next.js and Tailwind.",
      type: "Web Design",
      progress: 75,
      status: "active",
      tasks: 12,
      completedTasks: 9,
      priority: "High",
      duration: "3 months",
      gradient: "from-blue-500 to-indigo-600"
    },
  ]);
  
  // Seed Communities
  const communities = await Community.create([
    { name: 'General', description: 'Global discussion channel', type: 'public' },
    { name: 'Frontend Devs', description: 'Sharing UI tips and tricks', type: 'private' },
  ]);

  // Seed Messages
  const admin = await User.findOne({ role: 'admin' });
  if (admin && admin._id) {
    await Message.create([
      { message: 'Welcome to the system!', sender: admin._id as any, community: null },
      { message: 'Let\'s get started on the new projects.', sender: admin._id as any, community: (communities[0] as any)?._id },
    ] as any);
  }

  console.log('Database seeded successfully');
  process.exit();
};

seedData();
