import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import questionRoutes from './routes/questions.routes';
import authenticityRoutes from './routes/authenticity.routes';
import vouchingRoutes from './routes/vouching.routes';
import userRoutes from './routes/users.routes';
import matchingRoutes from './routes/matching.routes';
import adminRoutes from './routes/admin';
import { requestContext } from './middleware/request-context.middleware';
import logger from './lib/logger';
import prisma from './lib/prisma';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

// Security Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*', // Lock down in production
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate Limiting (Memory for now)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// Observability
app.use(express.json());
app.use(requestContext); // Log requests

// Routes
app.use('/auth', authRoutes);
app.use('/questions', questionRoutes);
app.use('/authenticity', authenticityRoutes);
app.use('/vouch', vouchingRoutes);
app.use('/users', userRoutes);
app.use('/matches', matchingRoutes);
app.use('/admin', adminRoutes);

// Health Checks
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'api-core' });
});

app.get('/health/deep', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: 'ok', database: 'connected', service: 'api-core' });
    } catch (error) {
        logger.error('Deep health check failed', { error });
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
});

app.listen(Number(port), '0.0.0.0', () => {
    logger.info(`[api-core] Server is running at http://0.0.0.0:${port}`);
});
