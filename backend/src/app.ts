import express from 'express';
import type { ErrorRequestHandler } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import multer from 'multer';
import pool from './config/db.js';
import router from './routes/projects.js';
import { ValidationError } from './error.js';
import { uploadsRoot } from './storage/storage.js';
import programmesRouter from './routes/programmes.js';

console.log('app.ts loaded');

const app = express();
app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors());
app.use(express.json());
app.use('/api/projects', router);
app.use('/api/programmes', programmesRouter);

app.use('/uploads', express.static(uploadsRoot));

app.get('/api/health', async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok' });
});

app.use('/api/projects', router);

app.use((_req, res) => {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } });
});

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ValidationError) {
    res.status(422).json({
      error: { code: 'VALIDATION_ERROR', message: 'Some fields need attention', fields: err.fields },
    });
    return;
  }

  if (err instanceof multer.MulterError) {
    const tooBig = err.code === 'LIMIT_FILE_SIZE';
    res.status(tooBig ? 413 : 400).json({
      error: {
        code: err.code,
        message: tooBig ? 'A file is too large' : 'Unexpected or too many files',
      },
    });
    return;
  }

  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL', message: 'Something went wrong' } });
};
app.use(errorHandler);

export default app;