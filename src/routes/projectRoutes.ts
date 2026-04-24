import express from 'express';
import { getMyProjects, createProject } from '../controllers/projectController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/user/my', authenticate, getMyProjects);
router.post('/', authenticate, createProject);

export default router;
