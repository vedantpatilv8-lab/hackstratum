import express from 'express';
import { createCheckoutSession, confirmMockPayment, getSubscriptionStatus } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/create-checkout-session', createCheckoutSession);
router.post('/confirm-mock', confirmMockPayment);
router.get('/status', getSubscriptionStatus);

export default router;