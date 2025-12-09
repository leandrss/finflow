import { Category } from './types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Alimentação', icon: 'UtensilsCrossed', color: '#10b981' },
  { id: '2', name: 'Transporte', icon: 'Car', color: '#3b82f6' },
  { id: '3', name: 'Lazer', icon: 'Gamepad2', color: '#a855f7' },
  { id: '4', name: 'Casa', icon: 'Home', color: '#f59e0b' },
  { id: '5', name: 'Contas', icon: 'FileText', color: '#ef4444' },
  { id: '6', name: 'Saúde', icon: 'Heart', color: '#ec4899' },
  { id: '7', name: 'Educação', icon: 'GraduationCap', color: '#8b5cf6' },
  { id: '8', name: 'Outros', icon: 'MoreHorizontal', color: '#6b7280' },
];

export const PAYMENT_METHODS = [
  'Dinheiro',
  'Cartão de Crédito',
  'Cartão de Débito',
  'PIX',
  'Transferência',
];
