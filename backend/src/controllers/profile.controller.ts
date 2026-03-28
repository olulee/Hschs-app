import { Response, NextFunction } from 'express';
import { prisma } from '../utils/prisma';
import { createError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

export const getMyProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const profile = await prisma.alumniProfile.findUnique({
      where: { user_id: req.user!.userId },
      include: { user: { select: { full_name: true, email: true, role: true } } },
    });
    if (!profile) return next(createError('Profile not found', 404));
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
};

export const updateMyProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      graduation_year, department, occupation, company,
      country, state_city, bio, phone_number, linkedin_url, profile_image_url,
    } = req.body;

    const profile = await prisma.alumniProfile.upsert({
      where: { user_id: req.user!.userId },
      update: {
        graduation_year: graduation_year ? parseInt(graduation_year) : undefined,
        department, occupation, company, country, state_city,
        bio, phone_number, linkedin_url, profile_image_url,
      },
      create: {
        user_id: req.user!.userId,
        graduation_year: graduation_year ? parseInt(graduation_year) : undefined,
        department, occupation, company, country, state_city,
        bio, phone_number, linkedin_url, profile_image_url,
      },
    });

    // Also update full_name if provided
    if (req.body.full_name) {
      await prisma.user.update({
        where: { id: req.user!.userId },
        data: { full_name: req.body.full_name },
      });
    }

    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
};

export const getMembers = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { search, graduation_year, department, country, page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (graduation_year) where.graduation_year = parseInt(graduation_year as string);
    if (department) where.department = { contains: department as string, mode: 'insensitive' };
    if (country) where.country = { contains: country as string, mode: 'insensitive' };
    if (search) {
      where.user = { full_name: { contains: search as string, mode: 'insensitive' } };
    }

    const [members, total] = await Promise.all([
      prisma.alumniProfile.findMany({
        where,
        skip,
        take: parseInt(limit as string),
        include: {
          user: {
            select: {
              id: true,
              full_name: true,
              email: true,
              memberships: {
                where: { status: 'ACTIVE' },
                take: 1,
                select: { status: true, expiry_date: true, badge_label: true },
              },
            },
          },
        },
        orderBy: { user: { full_name: 'asc' } },
      }),
      prisma.alumniProfile.count({ where }),
    ]);

    res.json({ success: true, members, total, page: parseInt(page as string), limit: parseInt(limit as string) });
  } catch (err) {
    next(err);
  }
};

export const getMemberById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const profile = await prisma.alumniProfile.findFirst({
      where: { user_id: id },
      include: {
        user: {
          select: {
            id: true,
            full_name: true,
            memberships: {
              where: { status: 'ACTIVE' },
              take: 1,
              select: { status: true, expiry_date: true, badge_label: true },
            },
          },
        },
      },
    });
    if (!profile) return next(createError('Member not found', 404));
    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
};

