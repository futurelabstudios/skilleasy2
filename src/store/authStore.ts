import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  logout: () => void;
}

// Mock users database
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Chen',
    email: 'alex@engineering.com',
    department: 'Engineering',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@marketing.com',
    department: 'Marketing',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael@hr.com',
    department: 'HR',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@finance.com',
    department: 'Finance',
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'david@sales.com',
    department: 'Sales',
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa@operations.com',
    department: 'Operations',
  },
  {
    id: '7',
    name: 'Robert Martinez',
    email: 'robert@legal.com',
    department: 'Legal',
  },
  {
    id: '8',
    name: 'Jennifer Lee',
    email: 'jennifer@itsupport.com',
    department: 'IT Support',
  },
  {
    id: '9',
    name: 'Thomas White',
    email: 'thomas@customerservice.com',
    department: 'Customer Service',
  },
  {
    id: '10',
    name: 'Amanda Taylor',
    email: 'amanda@rnd.com',
    department: 'Research & Development',
  },
  {
    id: '11',
    name: 'James Moore',
    email: 'james@productivity.com',
    department: 'Productivity',
  },
];

export const useAuthStore = create<AuthState>((set) => ({
  user: mockUsers[0], // Automatically log in the first user
  isAuthenticated: true,
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
}));

