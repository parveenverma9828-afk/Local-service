export type Role = 'CUSTOMER' | 'PROVIDER';

export type View = 'LANDING' | 'HOME' | 'AUTH' | 'OTP' | 'PROFILE_SETUP' | 'DASHBOARD' | 'REQUEST_FORM';

export interface UserProfile {
  fullName: string;
  mobileNumber: string;
  email?: string;
  location: string;
  serviceType?: string; // For providers
  experience?: string; // For providers
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  customerName: string;
  serviceType: string;
  description: string;
  location: string;
  imageUrl?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  createdAt: number;
}

export const SERVICES = [
  { id: 'plumber', name: 'Plumber', icon: 'Droplets' },
  { id: 'electrician', name: 'Electrician', icon: 'Zap' },
  { id: 'carpenter', name: 'Carpenter', icon: 'Hammer' },
  { id: 'mechanic', name: 'Mechanic', icon: 'Wrench' },
  { id: 'cleaner', name: 'Cleaner', icon: 'Sparkles' },
  { id: 'other', name: 'Other', icon: 'MoreHorizontal' },
];

export const MOCK_PROVIDERS = [
  { id: 'p1', name: 'John Doe', service: 'Plumber', rating: 4.8, experience: '5 years', location: 'Downtown' },
  { id: 'p2', name: 'Mike Smith', service: 'Electrician', rating: 4.9, experience: '8 years', location: 'Uptown' },
  { id: 'p3', name: 'Sarah Wilson', service: 'Cleaner', rating: 4.7, experience: '3 years', location: 'Midtown' },
];
