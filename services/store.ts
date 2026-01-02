import { Equb, EqubStatus, PaymentStatus, Penalty, Transaction, User, UserRole } from '../types';

// Mock Data
const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Abebe Bikila',
    email: 'abebe@example.com',
    role: UserRole.HOST, // Abebe hosts and participates
    avatarUrl: 'https://i.pravatar.cc/150?u=abebe',
    balance: 5000,
  },
  {
    id: 'u2',
    name: 'Sara Tadesse',
    email: 'sara@example.com',
    role: UserRole.PARTICIPANT,
    avatarUrl: 'https://i.pravatar.cc/150?u=sara',
    balance: 2000,
  }
];

const MOCK_EQUBS: Equb[] = [
  {
    id: 'e1',
    name: 'Addis Small Business Circle',
    description: 'A rotational savings group for shop owners in Merkato.',
    hostId: 'u1',
    hostName: 'Abebe Bikila',
    amountPerRound: 5000,
    totalRounds: 10,
    currentRound: 3,
    maxParticipants: 10,
    currentParticipantsCount: 8,
    startDate: '2023-11-01',
    status: EqubStatus.ACTIVE,
    participants: ['u1', 'u2'],
  },
  {
    id: 'e2',
    name: 'Weekend Tech Startups',
    description: 'Support group for early stage tech founders.',
    hostId: 'u1',
    hostName: 'Abebe Bikila',
    amountPerRound: 10000,
    totalRounds: 5,
    currentRound: 1,
    maxParticipants: 5,
    currentParticipantsCount: 2,
    startDate: '2024-01-15',
    status: EqubStatus.OPEN,
    participants: ['u1'],
  },
  {
    id: 'e3',
    name: 'Community Car Fund',
    description: 'Saving up for vehicle down payments.',
    hostId: 'u3',
    hostName: 'Kebede Michael',
    amountPerRound: 2000,
    totalRounds: 12,
    currentRound: 0,
    maxParticipants: 12,
    currentParticipantsCount: 5,
    startDate: '2024-02-01',
    status: EqubStatus.OPEN,
    participants: [],
  }
];

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    equbId: 'e1',
    userId: 'u1',
    amount: 5000,
    date: '2023-11-01',
    type: 'CONTRIBUTION',
    status: PaymentStatus.COMPLETED,
    method: 'TELEBIRR',
  },
  {
    id: 't2',
    equbId: 'e1',
    userId: 'u2',
    amount: 5000,
    date: '2023-11-01',
    type: 'CONTRIBUTION',
    status: PaymentStatus.COMPLETED,
    method: 'ETHSWITCH',
  }
];

const MOCK_PENALTIES: Penalty[] = [
  {
    id: 'p1',
    equbId: 'e1',
    userId: 'u1', // Abebe owes a penalty just for demo
    amount: 200,
    reason: 'Late payment for Round 2',
    status: 'UNPAID',
    date: '2023-12-05',
  }
];

// Service Functions

export const getCurrentUser = (): User => MOCK_USERS[0]; // Simulate logged in user

export const getEqubs = async (): Promise<Equb[]> => {
  return new Promise((resolve) => setTimeout(() => resolve([...MOCK_EQUBS]), 500));
};

export const getMyEqubs = async (userId: string): Promise<Equb[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_EQUBS.filter(e => e.participants.includes(userId) || e.hostId === userId));
    }, 500);
  });
};

export const getEqubDetails = async (id: string): Promise<Equb | undefined> => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_EQUBS.find(e => e.id === id)), 400));
};

export const createEqub = async (data: Omit<Equb, 'id' | 'hostId' | 'hostName' | 'currentRound' | 'currentParticipantsCount' | 'status' | 'participants'>): Promise<Equb> => {
  const user = getCurrentUser();
  const newEqub: Equb = {
    id: `e${Date.now()}`,
    hostId: user.id,
    hostName: user.name,
    currentRound: 0,
    currentParticipantsCount: 1,
    status: EqubStatus.OPEN,
    participants: [user.id],
    ...data,
  };
  MOCK_EQUBS.push(newEqub);
  return Promise.resolve(newEqub);
};

export const joinEqub = async (equbId: string, userId: string): Promise<boolean> => {
  const equb = MOCK_EQUBS.find(e => e.id === equbId);
  if (equb && !equb.participants.includes(userId)) {
    equb.participants.push(userId);
    equb.currentParticipantsCount += 1;
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

export const processPayment = async (amount: number, method: 'TELEBIRR' | 'ETHSWITCH'): Promise<boolean> => {
  // Simulate payment gateway delay
  return new Promise((resolve) => setTimeout(() => resolve(true), 2000));
};

export const getTransactions = async (userId: string): Promise<Transaction[]> => {
  return Promise.resolve(MOCK_TRANSACTIONS.filter(t => t.userId === userId));
};

export const getPenalties = async (userId: string): Promise<Penalty[]> => {
  return Promise.resolve(MOCK_PENALTIES.filter(p => p.userId === userId));
};

export const payPenalty = async (penaltyId: string): Promise<void> => {
  const penalty = MOCK_PENALTIES.find(p => p.id === penaltyId);
  if (penalty) {
    penalty.status = 'PAID';
  }
};
