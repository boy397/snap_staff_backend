import express from 'express';
import { 
  getAllCommunities, 
  getCommunityMessages, 
  postCommunityMessage 
} from '../controllers/communityController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/all', authenticate, getAllCommunities);
router.get('/message/all/:communityId', authenticate, getCommunityMessages);
router.post('/message/post', authenticate, postCommunityMessage);

export default router;
