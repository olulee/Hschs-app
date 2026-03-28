import { Router } from 'express';
import { handleWebhook, verifyPayment, getMyPayments } from '../controllers/payment.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/webhook', handleWebhook);
router.get('/verify/:reference', authenticate, verifyPayment);
router.get('/my', authenticate, getMyPayments);

export default router;

