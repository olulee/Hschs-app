import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const handleWebhook = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const secret = process.env.PAYSTACK_SECRET_KEY!;
    const hash = crypto
      .createHmac('sha512', secret)
      .update(req.body)
      .digest('hex');

    if (hash !== req.headers['x-paystack-signature']) {
      res.status(401).json({ message: 'Invalid signature' });
      return;
    }

    const event = JSON.parse(req.body.toString());

    if (event.event === 'charge.success') {
      const { reference, amount, metadata } = event.data;
      const { user_id, membership_id } = metadata;

      // Create payment record
      await prisma.payment.create({
        data: {
          user_id,
          membership_id,
          amount: amount / 100,
          currency: 'NGN',
          payment_provider: 'paystack',
          payment_reference: reference,
          payment_status: 'SUCCESSFUL',
          paid_at: new Date(),
        },
      });

      // Activate membership
      const membership = await prisma.membership.findUnique({
        where: { id: membership_id },
        include: { plan: true },
      });

      if (membership) {
        const start_date = new Date();
        const expiry_date = new Date();
        expiry_date.setMonth(expiry_date.getMonth() + membership.plan.duration_in_months);

        await prisma.membership.update({
          where: { id: membership_id },
          data: { status: 'ACTIVE', start_date, expiry_date },
        });
      }
    }

    res.status(200).json({ received: true });
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { reference } = req.params;
    const payment = await prisma.payment.findUnique({
      where: { payment_reference: reference },
      include: { membership: { include: { plan: true } } },
    });
    res.json({ success: true, payment });
  } catch (err) {
    next(err);
  }
};

export const getMyPayments = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const payments = await prisma.payment.findMany({
      where: { user_id: req.user!.userId },
      orderBy: { created_at: 'desc' },
      include: { membership: { include: { plan: true } } },
    });
    res.json({ success: true, payments });
  } catch (err) {
    next(err);
  }
};

