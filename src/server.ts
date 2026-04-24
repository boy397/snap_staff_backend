import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes';
import clientRoutes from './routes/clientRoutes';
import projectRoutes from './routes/projectRoutes';
import communityRoutes from './routes/communityRoutes';
import gcmRoutes from './routes/gcmRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/project', projectRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/gcm', gcmRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('SnapStaff API is running...');
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));
} else {
  console.log('MONGODB_URI is not defined. Please check your .env file.');
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
