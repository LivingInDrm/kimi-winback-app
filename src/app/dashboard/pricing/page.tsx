'use client';

import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'For individuals testing the waters.',
    features: ['Up to 20 inquiries', 'Up to 30 tasks', 'Basic reports', 'Email support']
  },
  {
    name: 'Growth',
    price: '$19',
    period: '/month',
    description: 'For small business owners ready to grow.',
    features: [
      'Unlimited inquiries',
      'Unlimited tasks',
      'Weekly performance charts',
      'Priority email support',
      'Team members (3)'
    ]
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    description: 'For growing teams with more needs.',
    features: [
      'Everything in Growth',
      'Unlimited team members',
      'Advanced analytics',
      'API access',
      'Dedicated support'
    ]
  }
];

export default function PricingPage() {
  return (
    <PageContainer>
      <div className='space-y-8'>
        <div className='text-center'>
          <h2 className='text-2xl font-bold tracking-tight'>Pricing Plans</h2>
          <p className='text-muted-foreground mt-2'>
            Simple, transparent pricing for your business.
          </p>
        </div>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {plans.map((plan) => (
            <Card key={plan.name} className='flex flex-col'>
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className='mt-2 flex items-end gap-1'>
                  <span className='text-3xl font-bold'>{plan.price}</span>
                  {plan.period && (
                    <span className='text-muted-foreground text-sm'>{plan.period}</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className='flex-1'>
                <ul className='space-y-2'>
                  {plan.features.map((f) => (
                    <li key={f} className='flex items-center gap-2 text-sm'>
                      <Check className='h-4 w-4 text-primary' />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className='mt-6 w-full'>
                  {plan.price === 'Free' ? 'Get started' : 'Subscribe'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
