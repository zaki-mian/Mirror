import { Router } from 'express';
import { vouchForUser, getNetworkGraph } from '../controllers/vouching.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticateToken, vouchForUser);
router.get('/graph', authenticateToken, getNetworkGraph);

export default router;
