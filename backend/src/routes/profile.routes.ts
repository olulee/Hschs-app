import { Router } from 'express';
import { getMyProfile, updateMyProfile, getMembers, getMemberById } from '../controllers/profile.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticate, getMyProfile);
router.put('/me', authenticate, updateMyProfile);
router.get('/members', authenticate, getMembers);
router.get('/members/:id', authenticate, getMemberById);

export default router;

