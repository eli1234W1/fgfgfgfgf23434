import { ServerPackage, Feature } from './types';

export const PACKAGES: ServerPackage[] = [
  {
    id: 'basic',
    name: 'Basic Package',
    price: 12,
    currency: 'USD',
    billingCycle: 'Every 2 Months',
    ram: '8GB',
    cpu: '1 Core',
    disk: '30,720MB (30GB)',
    slots: 'Unlimited',
    icon: 'box',
    color: 'from-blue-400 to-cyan-400'
  },
  {
    id: 'advanced',
    name: 'Advanced Package',
    price: 20,
    currency: 'USD',
    billingCycle: 'Every 2 Months',
    ram: '12GB',
    cpu: '2 Cores',
    disk: '51,200MB (50GB)',
    slots: 'Unlimited',
    icon: 'hexagon',
    recommended: true,
    color: 'from-indigo-400 to-purple-400'
  },
  {
    id: 'exclusive',
    name: 'Exclusive Package',
    price: 28,
    currency: 'USD',
    billingCycle: 'Every 2 Months',
    ram: '16GB',
    cpu: '4 Cores',
    disk: '71,680MB (70GB)',
    slots: 'Unlimited',
    icon: 'diamond',
    color: 'from-purple-400 to-pink-400'
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: 35,
    currency: 'USD',
    billingCycle: 'Every 2 Months',
    ram: '20GB',
    cpu: '4 Cores',
    disk: '92,160MB (90GB)',
    slots: 'Unlimited',
    icon: 'crown',
    color: 'from-amber-300 to-yellow-500'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'DDoS Protection',
    description: 'Advanced mitigation to keep your server online during attacks.',
    icon: 'shield'
  },
  {
    title: 'Instant Setup',
    description: 'Your server is ready to play within seconds of payment.',
    icon: 'zap'
  },
  {
    title: 'Global Locations',
    description: 'Select from our premium locations in Europe.',
    icon: 'globe'
  },
  {
    title: 'Automated Backups',
    description: 'Daily backups included in all plans to keep data safe.',
    icon: 'database'
  }
];

export const LOCATIONS = [
  "Germany",
  "France"
];