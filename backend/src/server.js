import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB, disconnectDB, dbStatus } from './config/db.js';
import { seedSneakers } from './seed/sneakerSeedService.js';
import sneakerRoutes from './routes/sneakerRoutes.js';
import designRoutes from './routes/designRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const PORT = Number(process.env.PORT) || 5000;

const configuredOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const localOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173'];

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (configuredOrigins.includes(origin) || localOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      database: dbStatus(),
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use('/api/sneakers', sneakerRoutes);
app.use('/api/designs', designRoutes);

app.use(notFound);
app.use(errorHandler);

let server;

async function start() {
  try {
    await connectDB();
    await seedSneakers();

    server = app.listen(PORT, () => {
      console.log(`[api] Nike 3D Studio API listening on http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('[api] Failed to start:', error);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`\n[api] ${signal} received, shutting down...`);
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDB();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start();

export default app;
