import { Response, NextFunction } from 'express';
import { prisma } from '../utils/prisma';
import { createError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const getMyMembership = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const membership = await prisma.membership.findFirst({
      where: { user_id: req.user!.userId },
      orderBy: { created_at: 'desc' },
      include: { plan: true },
    });
    res.json({ success: true, membership });
  } catch (err) {
    next(err);
  }
};

export const getMembershipHistory = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const memberships = await prisma.membership.findMany({
      where: { user_id: req.user!.userId },
      orderBy: { created_at: 'desc' },
      include: { plan: true, payments: true },
    });
    res.json({ success: true, memberships });
  } catch (err) {
    next(err);
  }
};

export const initiatePay = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { plan_id } = req.body;
    const plan = await prisma.membershipPlan.findUnique({ where: { id: plan_id } });
    if (!plan || !plan.is_active) return next(createError('Plan not found or inactive', 404));

    // Create pending membership
    const membership = await prisma.membership.create({
      data: {
        user_id: req.user!.userId,
        plan_id: plan.id,
        status: 'PENDING',
        badge_label: plan.badge_label,
      },
    });

    // In production, initialize Paystack here and return authorization_url
    // For MVP, return membership details for frontend to handle
    res.json({
      success: true,
      membership,
      plan,
      paystack_public_key: process.env.PAYSTACK_PUBLIC_KEY,
    });
  } catch (err) {
    next(err);
  }
};

export const getPlans = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const plans = await prisma.membershipPlan.findMany({ where: { is_active: true } });
    res.json({ success: true, plans });
  } catch (err) {
    next(err);
  }
};

