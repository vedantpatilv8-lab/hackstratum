import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';

import authRoutes from './routes/authRoutes.js';
import challengeRoutes from './routes/challengeRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import moduleRoutes from './routes/moduleRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import learningPathRoutes from './routes/learningPathRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';
import labRoutes from './routes/labRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import studyMaterialRoutes from "./routes/studyMaterialRoutes.js";

dotenv.config();

const app = express();

app.get('/__hackstratum_debug', (req, res) => {
  res.json({
    success: true,
    server: 'HackStratum',
    version: 'production-debug-1',
    time: new Date().toISOString(),
    mongo: mongoose.connection.readyState === 1,
  });
});

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin header
      // (Postman, server-to-server requests, health checks, etc.)
      if (!origin) {
        return callback(null, true);
      }

      const allowedOrigins = [
        'http://localhost:5173',
        'https://hackstratum.vercel.app',
        'https://hackstratum-cdw8.vercel.app',
      ];

      const isAllowed =
        allowedOrigins.includes(origin) ||
        origin.endsWith('-hackstratum.vercel.app');

      if (isAllowed) {
        return callback(null, true);
      }

      console.warn(`CORS blocked origin: ${origin}`);
      return callback(new Error(`CORS blocked origin: ${origin}`));
    },

    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/challenges', challengeRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/learning-paths', learningPathRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/labs', labRoutes);
app.use('/api/progress', progressRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log('================================');
    console.log('HackStratum Backend Starting');
    console.log('================================');

    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from .env');
    }

    console.log('MongoDB URI loaded');

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
      connectTimeoutMS: 30000,
      socketTimeoutMS: 30000,
    });

    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`HackStratum server running on http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
    });

  } catch (error) {
    console.error('================================');
    console.error('MONGODB CONNECTION FAILED');
    console.error('================================');
    console.error(error);

    process.exit(1);
  }
}

startServer();