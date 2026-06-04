import { NavGroup } from '@/types';

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        title: 'Dashboard',
        url: '/dashboard/overview',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'd'],
        items: []
      },
      {
        title: 'Inquiries',
        url: '/dashboard/inquiries',
        icon: 'chat',
        isActive: false,
        items: []
      },
      {
        title: 'Tasks',
        url: '/dashboard/tasks',
        icon: 'kanban',
        isActive: false,
        items: []
      },
      {
        title: 'Performance',
        url: '/dashboard/performance',
        icon: 'product',
        isActive: false,
        items: []
      },
      {
        title: 'Pricing',
        url: '/dashboard/pricing',
        icon: 'billing',
        isActive: false,
        items: []
      }
    ]
  },
  {
    label: 'Account',
    items: [
      {
        title: 'Profile',
        url: '/dashboard/profile',
        icon: 'account',
        isActive: false,
        items: []
      },
      {
        title: 'Logout',
        url: '/auth/sign-in',
        icon: 'logout',
        isActive: false,
        items: []
      }
    ]
  }
];
