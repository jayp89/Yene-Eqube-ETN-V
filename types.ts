export enum UserRole {
  PARTICIPANT = 'PARTICIPANT',
  HOST = 'HOST',
  ADMIN = 'ADMIN'
}

export enum EqubStatus {
  OPEN = 'OPEN',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  balance: number;
}

export interface Equb {
  id: string;
  name: string;
  description: string;
  hostId: string;
  hostName: string;
  amountPerRound: number;
  totalRounds: number;
  currentRound: number;
  maxParticipants: number;
  currentParticipantsCount: number;
  startDate: string;
  status: EqubStatus;
  participants: string[]; // User IDs
}

export interface Transaction {
  id: string;
  equbId: string;
  userId: string;
  amount: number;
  date: string;
  type: 'CONTRIBUTION' | 'PAYOUT' | 'PENALTY';
  status: PaymentStatus;
  method?: 'TELEBIRR' | 'ETHSWITCH';
}

export interface Penalty {
  id: string;
  equbId: string;
  userId: string;
  amount: number;
  reason: string;
  status: 'UNPAID' | 'PAID';
  date: string;
}
