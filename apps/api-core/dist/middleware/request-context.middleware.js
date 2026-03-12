"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestContext = void 0;
const crypto_1 = require("crypto");
const logger_1 = __importDefault(require("../lib/logger"));
const requestContext = (req, res, next) => {
    req.id = (0, crypto_1.randomUUID)();
    res.setHeader('X-Request-ID', req.id);
    // Log Request
    logger_1.default.info(`Incoming ${req.method} ${req.url}`, {
        requestId: req.id,
        ip: req.ip,
        userAgent: req.get('user-agent')
    });
    // Capture Response Time
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger_1.default.info(`Completed ${req.method} ${req.url} ${res.statusCode}`, {
            requestId: req.id,
            statusCode: res.statusCode,
            duration: `${duration}ms`
        });
    });
    next();
};
exports.requestContext = requestContext;
