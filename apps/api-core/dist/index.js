"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const questions_routes_1 = __importDefault(require("./routes/questions.routes"));
const authenticity_routes_1 = __importDefault(require("./routes/authenticity.routes"));
const vouching_routes_1 = __importDefault(require("./routes/vouching.routes"));
const users_routes_1 = __importDefault(require("./routes/users.routes"));
const matching_routes_1 = __importDefault(require("./routes/matching.routes"));
const admin_1 = __importDefault(require("./routes/admin"));
const request_context_middleware_1 = require("./middleware/request-context.middleware");
const logger_1 = __importDefault(require("./lib/logger"));
const prisma_1 = __importDefault(require("./lib/prisma"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5001;
// Security Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: process.env.CORS_ORIGIN || '*', // Lock down in production
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
// Rate Limiting (Memory for now)
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
// Observability
app.use(express_1.default.json());
app.use(request_context_middleware_1.requestContext); // Log requests
// Routes
app.use('/auth', auth_routes_1.default);
app.use('/questions', questions_routes_1.default);
app.use('/authenticity', authenticity_routes_1.default);
app.use('/vouch', vouching_routes_1.default);
app.use('/users', users_routes_1.default);
app.use('/matches', matching_routes_1.default);
app.use('/admin', admin_1.default);
// Health Checks
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'api-core' });
});
app.get('/health/deep', async (req, res) => {
    try {
        await prisma_1.default.$queryRaw `SELECT 1`;
        res.json({ status: 'ok', database: 'connected', service: 'api-core' });
    }
    catch (error) {
        logger_1.default.error('Deep health check failed', { error });
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
});
app.listen(Number(port), '127.0.0.1', () => {
    logger_1.default.info(`[api-core] Server is running at http://127.0.0.1:${port}`);
});
