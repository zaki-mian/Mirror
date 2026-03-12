import { Router } from 'express';
import { getMyScore } from '../controllers/authenticity.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticateToken, getMyScore);

export default router;
