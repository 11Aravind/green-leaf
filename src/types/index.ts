export interface Transaction {
  id?: string;
  amount: number;
  category: string;
  purpose: string;
  description?: string;
  date: string;
  type: 'expense' | 'income' | 'savings';
  userId: string;
  createdAt?: any;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface TransactionState {
  items: Transaction[];
  loading: boolean;
  error: string | null;
  isLoaded?: boolean;
}
