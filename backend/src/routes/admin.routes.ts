import { Router } from 'express';
import {
  getStats, getAllMembers, updateMemberStatus,
  approveManualPayment, getAllPayments, managePlans, createPlan
} from '../controllers/admin.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/stats', getStats);
router.get('/members', getAllMembers);
router.patch('/members/:id/status', updateMemberStatus);
router.post('/manual-payment', approveManualPayment);
router.get('/payments', getAllPayments);
router.get('/plans', managePlans);
router.post('/plans', createPlan);

export default router;

