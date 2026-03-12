import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';
import logger from '../lib/logger';

export const requestContext = (req: Request, res: Response, next: NextFunction) => {
    req.id = randomUUID();
    res.setHeader('X-Request-ID', req.id);

    // Log Request
    logger.info(`Incoming ${req.method} ${req.url}`, {
        requestId: req.id,
        ip: req.ip,
        userAgent: req.get('user-agent')
    });

    // Capture Response Time
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.info(`Completed ${req.method} ${req.url} ${res.statusCode}`, {
            requestId: req.id,
            statusCode: res.statusCode,
            duration: `${duration}ms`
        });
    });

    next();
};

// Extend Express Request type
declare global {
    namespace Express {
        interface Request {
            id: string;
        }
    }
}
