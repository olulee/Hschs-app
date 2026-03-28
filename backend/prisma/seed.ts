import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('Admin@1234', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@alumniapp.com' },
    update: {},
    create: {
      full_name: 'Super Admin',
      email: 'admin@alumniapp.com',
      password_hash: adminPassword,
      role: 'ADMIN',
      is_verified: true,
      profile: { create: { occupation: 'System Administrator' } },
    },
  });
  console.log(`✅ Admin created: ${admin.email}`);

  // Create membership plans
  const plans = await Promise.all([
    prisma.membershipPlan.upsert({
      where: { id: 'plan-annual' },
      update: {},
      create: {
        id: 'plan-annual',
        name: 'Annual Membership',
        amount: 5000,
        duration_in_months: 12,
        badge_label: 'Active Member',
        is_active: true,
      },
    }),
    prisma.membershipPlan.upsert({
      where: { id: 'plan-life' },
      update: {},
      create: {
        id: 'plan-life',
        name: 'Life Membership',
        amount: 30000,
        duration_in_months: 1200,
        badge_label: 'Life Member',
        is_active: true,
      },
    }),
  ]);
  console.log(`✅ ${plans.length} membership plans created`);

  // Create sample alumni members
  const sampleMembers = [
    { name: 'Adaeze Okonkwo', email: 'adaeze@example.com', dept: 'Computer Science', year: 2018, job: 'Software Engineer', company: 'Flutterwave', country: 'Nigeria', city: 'Lagos' },
    { name: 'Chukwuemeka Nwosu', email: 'emeka@example.com', dept: 'Medicine', year: 2015, job: 'Medical Doctor', company: 'Lagos University Teaching Hospital', country: 'Nigeria', city: 'Lagos' },
    { name: 'Fatima Abdullahi', email: 'fatima@example.com', dept: 'Law', year: 2019, job: 'Legal Counsel', company: 'Olaniwun Ajayi LP', country: 'Nigeria', city: 'Abuja' },
    { name: 'Oluwaseun Adesanya', email: 'seun@example.com', dept: 'Business Administration', year: 2017, job: 'Product Manager', company: 'Paystack', country: 'Nigeria', city: 'Lagos' },
    { name: 'Ngozi Eze', email: 'ngozi@example.com', dept: 'Economics', year: 2016, job: 'Financial Analyst', company: 'Access Bank', country: 'Nigeria', city: 'Port Harcourt' },
    { name: 'Tunde Bakare', email: 'tunde@example.com', dept: 'Engineering', year: 2020, job: 'Civil Engineer', company: 'Julius Berger', country: 'Nigeria', city: 'Abuja' },
  ];

  const userPassword = await bcrypt.hash('Password@1234', 12);

  for (const m of sampleMembers) {
    const user = await prisma.user.upsert({
      where: { email: m.email },
      update: {},
      create: {
        full_name: m.name,
        email: m.email,
        password_hash: userPassword,
        role: 'MEMBER',
        is_verified: true,
        profile: {
          create: {
            department: m.dept,
            graduation_year: m.year,
            occupation: m.job,
            company: m.company,
            country: m.country,
            state_city: m.city,
            bio: `${m.name} is a ${m.year} graduate of ${m.dept}. Currently working as ${m.job} at ${m.company}.`,
          },
        },
      },
    });

    // Activate membership for first 4 members
    if (sampleMembers.indexOf(m) < 4) {
      const expiry = new Date();
      expiry.setFullYear(expiry.getFullYear() + 1);

      const membership = await prisma.membership.create({
        data: {
          user_id: user.id,
          plan_id: 'plan-annual',
          status: 'ACTIVE',
          start_date: new Date(),
          expiry_date: expiry,
          badge_label: 'Active Member',
        },
      });

      await prisma.payment.create({
        data: {
          user_id: user.id,
          membership_id: membership.id,
          amount: 5000,
          currency: 'NGN',
          payment_provider: 'seed',
          payment_reference: `SEED-${user.id.slice(0, 8)}-${Date.now()}`,
          payment_status: 'SUCCESSFUL',
          paid_at: new Date(),
        },
      });
    }

    console.log(`✅ Member created: ${m.email}`);
  }

  console.log('\n🎉 Seed complete!');
  console.log('──────────────────────────────────────');
  console.log('Admin login:   admin@alumniapp.com / Admin@1234');
  console.log('Member login:  adaeze@example.com / Password@1234');
  console.log('──────────────────────────────────────');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

