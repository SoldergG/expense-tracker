export type Category =
  | "food"
  | "transport"
  | "housing"
  | "entertainment"
  | "health"
  | "shopping"
  | "education"
  | "other";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // ISO date string
  note?: string;
  created_at: string;
}

export interface ExpenseFormData {
  title: string;
  amount: string;
  category: Category;
  date: string;
  note?: string;
}

export const CATEGORIES: { value: Category; label: string; color: string; icon: string }[] = [
  { value: "food", label: "Food & Drink", color: "#f59e0b", icon: "🍔" },
  { value: "transport", label: "Transport", color: "#3b82f6", icon: "🚗" },
  { value: "housing", label: "Housing", color: "#8b5cf6", icon: "🏠" },
  { value: "entertainment", label: "Entertainment", color: "#ec4899", icon: "🎮" },
  { value: "health", label: "Health", color: "#10b981", icon: "💊" },
  { value: "shopping", label: "Shopping", color: "#f97316", icon: "🛍️" },
  { value: "education", label: "Education", color: "#06b6d4", icon: "📚" },
  { value: "other", label: "Other", color: "#6b7280", icon: "📦" },
];
