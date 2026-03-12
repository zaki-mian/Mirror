import { Router } from 'express';
import { getMatches, getMatchDetail } from '../controllers/matching.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticateToken, getMatches);
router.get('/:id', authenticateToken, getMatchDetail);

export default router;
