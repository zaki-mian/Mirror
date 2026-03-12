import { Router } from 'express';
import { getAllUsers } from '../controllers/users.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticateToken, getAllUsers);

export default router;
