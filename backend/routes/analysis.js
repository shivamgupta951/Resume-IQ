import express from 'express';
import { getInterviewQuestions, optimizeResume, compareResumes } from '../controllers/analysisController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/:id/interview-questions', getInterviewQuestions);
router.post('/:id/optimize', optimizeResume);
router.post('/compare', compareResumes);

export default router;
