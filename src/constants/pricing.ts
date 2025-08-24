import { PricingTier } from '@/types';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: {
      monthly: 0,
      yearly: 0,
    },
    description: 'Perfect for small businesses just getting started',
    features: [
      'Up to 50 products',
      'Basic analytics dashboard',
      'Email support',
      'Mobile app access',
      'Basic integrations',
      '1 team member',
    ],
    cta: 'Join Waitlist',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: {
      monthly: 2500,
      yearly: 25000,
    },
    description: 'Ideal for growing businesses with more needs',
    features: [
      'Up to 500 products',
      'Advanced analytics & reporting',
      'Priority support',
      'Marketing automation tools',
      'Custom branding',
      'Up to 3 team members',
      'Inventory management',
      'Advanced integrations',
    ],
    popular: true,
    cta: 'Join Waitlist',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: {
      monthly: 5500,
      yearly: 55000,
    },
    description: 'For established businesses with complex requirements',
    features: [
      'Unlimited products',
      'Custom analytics & insights',
      '24/7 priority support',
      'White-label options',
      'Custom integrations',
      'Unlimited team members',
      'Advanced security features',
      'Dedicated account manager',
      'Custom training sessions',
      'API access',
    ],
    cta: 'Join Waitlist',
  },
];

export const FAQ_DATA = [
  {
    question: 'Can I change my plan anytime?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, bank transfers, and local Algerian payment methods.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'No setup fees! The Starter plan is completely free, and paid plans include a 14-day free trial.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 30-day money-back guarantee if you\'re not satisfied with our service.',
  },
];
