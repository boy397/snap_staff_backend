import express from 'express';
import { getGlobalMessages, postGlobalMessage } from '../controllers/communityController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/all', authenticate, getGlobalMessages);
router.post('/post', authenticate, postGlobalMessage);

export default router;
