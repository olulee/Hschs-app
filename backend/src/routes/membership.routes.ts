import { Router } from 'express';
import { getMyMembership, getMembershipHistory, initiatePay, getPlans } from '../controllers/membership.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticate, getMyMembership);
router.get('/history', authenticate, getMembershipHistory);
router.post('/pay', authenticate, initiatePay);
router.get('/plans', authenticate, getPlans);

export default router;

