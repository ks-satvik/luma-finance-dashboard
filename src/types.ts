export type TransactionType = 'income' | 'expense'
export type Transaction = { id: string; merchant: string; note: string; amount: number; type: TransactionType; category: string; date: string; color: string; icon: string }
export type Budget = { id: string; name: string; limit: number; spent: number; color: string; icon: string }
export type Goal = { id: string; name: string; target: number; saved: number; due: string; emoji: string; color: string }
export type Page = 'Overview' | 'Transactions' | 'Budgets' | 'Goals'

