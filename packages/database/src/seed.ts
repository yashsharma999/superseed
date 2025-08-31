import { PrismaClient } from '@prisma/client';
import type {
  TargetAudience,
  Budget,
  Timeline,
  ContentMetadata,
} from '@vibe/types';

const prisma = new PrismaClient();

export async function seed() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.contentPerformance.deleteMany();
  await prisma.content.deleteMany();
  await prisma.campaignMetrics.deleteMany();
  await prisma.campaign.deleteMany();
  await prisma.tactic.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.marketingStrategy.deleteMany();
  await prisma.userPreferences.deleteMany();
  await prisma.userProfile.deleteMany();

  // Create sample user profiles
  const user1 = await prisma.userProfile.create({
    data: {
      clerkId: 'user_sample1',
      company: 'TechStart Inc.',
      industry: 'Technology',
      businessSize: 'startup',
      preferences: {
        create: {
          notifications: true,
          theme: 'light',
          language: 'en',
          timezone: 'America/New_York',
        },
      },
    },
  });

  const user2 = await prisma.userProfile.create({
    data: {
      clerkId: 'user_sample2',
      company: 'Growth Marketing Co.',
      industry: 'Marketing',
      businessSize: 'small',
      preferences: {
        create: {
          notifications: true,
          theme: 'dark',
          language: 'en',
          timezone: 'America/Los_Angeles',
        },
      },
    },
  });

  // Sample target audience data
  const sampleTargetAudience: TargetAudience = {
    demographics: {
      ageRange: '25-45',
      gender: 'All',
      location: 'North America',
      income: '$50,000-$100,000',
    },
    psychographics: {
      interests: ['Technology', 'Innovation', 'Productivity'],
      values: ['Efficiency', 'Quality', 'Growth'],
      lifestyle: 'Tech-savvy professionals',
    },
    behaviors: [
      {
        type: 'Online Shopping',
        description: 'Frequently purchases software and digital tools',
      },
      {
        type: 'Social Media',
        description: 'Active on LinkedIn and Twitter',
      },
    ],
  };

  // Sample budget data
  const sampleBudget: Budget = {
    total: 50000,
    allocated: {
      'Social Media': 15000,
      'Content Marketing': 20000,
      'Paid Advertising': 10000,
      'Email Marketing': 5000,
    },
  };

  // Sample timeline data
  const sampleTimeline: Timeline = {
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    milestones: [
      {
        id: '1',
        title: 'Launch Brand Awareness Campaign',
        date: new Date('2024-03-01'),
        completed: false,
      },
      {
        id: '2',
        title: 'Mid-year Performance Review',
        date: new Date('2024-06-30'),
        completed: false,
      },
    ],
  };

  // Create sample marketing strategies
  const strategy1 = await prisma.marketingStrategy.create({
    data: {
      userId: user1.id,
      title: 'Q1 2024 Growth Strategy',
      description:
        'Comprehensive marketing strategy focused on customer acquisition and brand awareness',
      status: 'active',
      targetAudience: sampleTargetAudience as any,
      budget: sampleBudget as any,
      timeline: sampleTimeline as any,
      goals: {
        create: [
          {
            title: 'Increase Website Traffic',
            description: 'Drive 50% more organic traffic to the website',
            target: 50,
            metric: 'percentage',
            deadline: new Date('2024-06-30'),
          },
          {
            title: 'Generate Qualified Leads',
            description: 'Generate 200 qualified leads per month',
            target: 200,
            metric: 'leads',
            deadline: new Date('2024-03-31'),
          },
        ],
      },
      tactics: {
        create: [
          {
            name: 'Content Marketing',
            description: 'Create valuable blog content and resources',
            channels: ['Blog', 'LinkedIn', 'Twitter'],
            budget: 20000,
          },
          {
            name: 'Social Media Advertising',
            description: 'Targeted ads on LinkedIn and Facebook',
            channels: ['LinkedIn', 'Facebook'],
            budget: 15000,
          },
        ],
      },
    },
  });

  const strategy2 = await prisma.marketingStrategy.create({
    data: {
      userId: user2.id,
      title: 'Brand Awareness Campaign',
      description: 'Multi-channel campaign to increase brand recognition',
      status: 'draft',
      targetAudience: {
        ...sampleTargetAudience,
        demographics: {
          ...sampleTargetAudience.demographics,
          ageRange: '30-55',
        },
      } as any,
      budget: {
        total: 75000,
        allocated: {
          'Social Media': 25000,
          'Content Marketing': 30000,
          'Influencer Marketing': 20000,
        },
      } as any,
      timeline: {
        ...sampleTimeline,
        startDate: new Date('2024-02-01'),
        endDate: new Date('2024-08-31'),
      } as any,
    },
  });

  // Create sample campaigns
  const campaign1 = await prisma.campaign.create({
    data: {
      strategyId: strategy1.id,
      name: 'Spring Product Launch',
      type: 'social',
      objectives: ['Increase brand awareness', 'Drive product signups'],
      budget: 25000,
      startDate: new Date('2024-03-01'),
      endDate: new Date('2024-05-31'),
      status: 'active',
      metrics: {
        create: {
          impressions: 150000,
          clicks: 7500,
          conversions: 450,
          cost: 18500,
          roi: 2.3,
        },
      },
    },
  });

  const campaign2 = await prisma.campaign.create({
    data: {
      strategyId: strategy2.id,
      name: 'Content Marketing Initiative',
      type: 'content',
      objectives: ['Establish thought leadership', 'Generate organic traffic'],
      budget: 15000,
      startDate: new Date('2024-02-15'),
      endDate: new Date('2024-06-15'),
      status: 'draft',
    },
  });

  // Sample content metadata
  const sampleContentMetadata: ContentMetadata = {
    tags: ['marketing', 'strategy', 'growth'],
    category: 'Educational',
    targetAudience: ['Marketing Managers', 'Business Owners'],
    channels: ['Blog', 'LinkedIn', 'Email'],
  };

  // Create sample content
  const content1 = await prisma.content.create({
    data: {
      campaignId: campaign1.id,
      title: '10 Marketing Strategies That Actually Work in 2024',
      type: 'blog',
      content:
        'In this comprehensive guide, we explore the most effective marketing strategies...',
      status: 'published',
      metadata: sampleContentMetadata as any,
      performance: {
        create: {
          views: 5200,
          engagement: 340,
          shares: 89,
          conversions: 23,
        },
      },
    },
  });

  const content2 = await prisma.content.create({
    data: {
      campaignId: campaign1.id,
      title: 'Social Media Post: Product Feature Highlight',
      type: 'social',
      content:
        'Excited to share our latest feature that helps you track ROI more effectively! 🚀',
      status: 'published',
      metadata: {
        ...sampleContentMetadata,
        tags: ['product', 'feature', 'roi'],
        channels: ['LinkedIn', 'Twitter'],
      } as any,
      performance: {
        create: {
          views: 1200,
          engagement: 156,
          shares: 34,
          conversions: 8,
        },
      },
    },
  });

  const content3 = await prisma.content.create({
    data: {
      title: 'Email Newsletter Template',
      type: 'email',
      content:
        'Weekly marketing insights and tips for growing your business...',
      status: 'draft',
      metadata: {
        tags: ['newsletter', 'email', 'insights'],
        category: 'Communication',
        targetAudience: ['Subscribers'],
        channels: ['Email'],
      } as any,
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`Created:`);
  console.log(`- ${2} user profiles`);
  console.log(`- ${2} marketing strategies`);
  console.log(`- ${2} campaigns`);
  console.log(`- ${3} content items`);
  console.log(`- Sample goals, tactics, and performance metrics`);
}

// Run seed if called directly
if (require.main === module) {
  seed()
    .catch((e) => {
      console.error('❌ Seeding failed:', e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
