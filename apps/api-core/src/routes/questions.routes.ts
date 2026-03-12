import { Router } from 'express';
import { getDailyQuestion, submitAnswer, createQuestion, getAllQuestions } from '../controllers/questions.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticateToken, getAllQuestions);
router.post('/', authenticateToken, createQuestion);
router.get('/daily', authenticateToken, getDailyQuestion);
router.post('/:questionId/answer', authenticateToken, submitAnswer);

export default router;
