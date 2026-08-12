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

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin header (Postman, server-to-server, etc.)
      if (!origin) {
        return callback(null, true);
      }

      const allowed =
        origin === 'http://localhost:5173' ||
        origin === 'https://hackstratum-cdw8.vercel.app' ||
        origin.endsWith('-hackstratum.vercel.app');

      if (allowed) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));
app.use("/api/study-materials", studyMaterialRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    message: 'HackStratum API is running',
  });
});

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