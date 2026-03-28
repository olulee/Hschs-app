import { Response, NextFunction } from 'express';
import { prisma } from '../utils/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export const getStats = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const [totalMembers, activeMembers, expiredMembers, payments] = await Promise.all([
      prisma.user.count({ where: { role: 'MEMBER' } }),
      prisma.membership.count({ where: { status: 'ACTIVE' } }),
      prisma.membership.count({ where: { status: 'EXPIRED' } }),
      prisma.payment.findMany({ where: { payment_status: 'SUCCESSFUL' }, select: { amount: true } }),
    ]);

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    const recentPayments = await prisma.payment.findMany({
      where: { payment_status: 'SUCCESSFUL' },
      orderBy: { paid_at: 'desc' },
      take: 10,
      include: { user: { select: { full_name: true, email: true } }, membership: { include: { plan: true } } },
    });

    res.json({ success: true, stats: { totalMembers, activeMembers, expiredMembers, totalRevenue, recentPayments } });
  } catch (err) {
    next(err);
  }
};

export const getAllMembers = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { search, status, page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { role: 'MEMBER' };
    if (search) where.OR = [
      { full_name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
    ];

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: parseInt(limit as string),
        select: {
          id: true, full_name: true, email: true, is_verified: true, created_at: true,
          profile: { select: { department: true, graduation_year: true } },
          memberships: {
            orderBy: { created_at: 'desc' },
            take: 1,
            select: { status: true, expiry_date: true, badge_label: true },
          },
        },
        orderBy: { created_at: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ success: true, users, total, page: parseInt(page as string) });
  } catch (err) {
    next(err);
  }
};

export const updateMemberStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const membership = await prisma.membership.findFirst({
      where: { user_id: id },
      orderBy: { created_at: 'desc' },
    });
    if (!membership) {
      res.status(404).json({ message: 'Membership not found' });
      return;
    }

    await prisma.membership.update({ where: { id: membership.id }, data: { status } });
    res.json({ success: true, message: 'Status updated' });
  } catch (err) {
    next(err);
  }
};

export const approveManualPayment = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { user_id, plan_id, reference } = req.body;

    const plan = await prisma.membershipPlan.findUnique({ where: { id: plan_id } });
    if (!plan) { res.status(404).json({ message: 'Plan not found' }); return; }

    const start_date = new Date();
    const expiry_date = new Date();
    expiry_date.setMonth(expiry_date.getMonth() + plan.duration_in_months);

    const membership = await prisma.membership.create({
      data: {
        user_id, plan_id, status: 'ACTIVE',
        start_date, expiry_date, badge_label: plan.badge_label,
      },
    });

    await prisma.payment.create({
      data: {
        user_id, membership_id: membership.id,
        amount: plan.amount, currency: 'NGN',
        payment_provider: 'manual',
        payment_reference: reference || `MANUAL-${Date.now()}`,
        payment_status: 'SUCCESSFUL',
        paid_at: new Date(),
      },
    });

    res.json({ success: true, membership });
  } catch (err) {
    next(err);
  }
};

export const getAllPayments = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const payments = await prisma.payment.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        user: { select: { full_name: true, email: true } },
        membership: { include: { plan: true } },
      },
    });
    res.json({ success: true, payments });
  } catch (err) {
    next(err);
  }
};

export const managePlans = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const plans = await prisma.membershipPlan.findMany({ orderBy: { amount: 'asc' } });
    res.json({ success: true, plans });
  } catch (err) {
    next(err);
  }
};

export const createPlan = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { name, amount, duration_in_months, badge_label } = req.body;
    const plan = await prisma.membershipPlan.create({
      data: { name, amount: parseFloat(amount), duration_in_months: parseInt(duration_in_months), badge_label },
    });
    res.status(201).json({ success: true, plan });
  } catch (err) {
    next(err);
  }
};

