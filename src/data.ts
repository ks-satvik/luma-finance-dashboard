import type { Budget, Goal, Transaction } from './types'

export const starterTransactions: Transaction[] = [
  { id: 't1', merchant: 'Northwind Studio', note: 'Monthly salary', amount: 4850, type: 'income', category: 'Income', date: '2026-11-24', color: '#d8f3dc', icon: 'N' },
  { id: 't2', merchant: 'Sonder Coffee', note: 'Flat white & pastry', amount: 14.80, type: 'expense', category: 'Food', date: '2026-11-24', color: '#ffe0cc', icon: 'S' },
  { id: 't3', merchant: 'June Home', note: 'Kitchen shelves', amount: 128.40, type: 'expense', category: 'Home', date: '2026-11-23', color: '#e4ddff', icon: 'J' },
  { id: 't4', merchant: 'Metro', note: 'Weekly transit pass', amount: 32, type: 'expense', category: 'Transport', date: '2026-11-22', color: '#d9f0ff', icon: 'M' },
  { id: 't5', merchant: 'Mori Market', note: 'Groceries', amount: 76.25, type: 'expense', category: 'Food', date: '2026-11-21', color: '#e9f4c4', icon: 'M' },
  { id: 't6', merchant: 'Figma', note: 'Professional plan', amount: 15, type: 'expense', category: 'Subscriptions', date: '2026-11-20', color: '#ffd8e4', icon: 'F' },
  { id: 't7', merchant: 'Freelance', note: 'Brand workshop', amount: 620, type: 'income', category: 'Income', date: '2026-11-18', color: '#d8f3dc', icon: 'F' },
  { id: 't8', merchant: 'Aster Books', note: 'Design anthology', amount: 44.90, type: 'expense', category: 'Lifestyle', date: '2026-11-17', color: '#fff0ba', icon: 'A' },
]
export const starterBudgets: Budget[] = [
  { id: 'b1', name: 'Food & dining', limit: 650, spent: 412, color: '#f3a683', icon: 'Utensils' },
  { id: 'b2', name: 'Home', limit: 400, spent: 238, color: '#a99be8', icon: 'House' },
  { id: 'b3', name: 'Transport', limit: 240, spent: 96, color: '#79b8d8', icon: 'Car' },
  { id: 'b4', name: 'Lifestyle', limit: 300, spent: 267, color: '#eabf55', icon: 'Sparkles' },
]
export const starterGoals: Goal[] = [
  { id: 'g1', name: 'Japan in spring', target: 5000, saved: 3250, due: 'Mar 2027', emoji: '✿', color: '#f6c5d2' },
  { id: 'g2', name: 'Emergency cushion', target: 12000, saved: 7800, due: 'Dec 2027', emoji: '☂', color: '#c8dfc6' },
  { id: 'g3', name: 'New camera', target: 2400, saved: 920, due: 'Aug 2027', emoji: '◉', color: '#c9dff2' },
]
export const chartData: Record<string, number[]> = {
  Week: [2440, 2380, 2590, 2520, 2770, 2690, 2942],
  Month: [2050, 2220, 2140, 2460, 2380, 2680, 2570, 2830, 2760, 2942],
  Year: [980, 1320, 1580, 1470, 1920, 2240, 2130, 2490, 2380, 2770, 2650, 2942],
}
export const categoryColors: Record<string, string> = { Food: '#F3A683', Home: '#A99BE8', Transport: '#79B8D8', Lifestyle: '#EABF55', Subscriptions: '#E997B1', Income: '#76B596', Other: '#A9AFBC' }
