import express from 'express';
import { uploadResume, getResumes, getResume, deleteResume, reanalyze } from '../controllers/resumeController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getResumes)
  .post(upload.single('resume'), uploadResume);

router.route('/:id')
  .get(getResume)
  .delete(deleteResume);

router.post('/:id/reanalyze', reanalyze);

export default router;
