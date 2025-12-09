export type TransactionType = 'despesa' | 'receita';

export interface Transaction {
  id: string;
  type: TransactionType;
  value: number;
  category: string;
  date: string;
  description: string;
  paymentMethod?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  totalSpent?: number;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}

export interface Goal {
  id: string;
  category: string;
  monthlyLimit: number;
  currentSpent: number;
  notifyOnLimit: boolean;
}
