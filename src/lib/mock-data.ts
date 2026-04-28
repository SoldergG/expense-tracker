import { Expense } from "@/types";

// Demo data used when Supabase is not configured
export const MOCK_EXPENSES: Expense[] = [
  { id: "1", title: "Groceries — Continente", amount: 54.30, category: "food", date: "2025-04-28", note: "Weekly shop", created_at: "2025-04-28T10:00:00Z" },
  { id: "2", title: "Spotify Premium", amount: 9.99, category: "entertainment", date: "2025-04-27", created_at: "2025-04-27T08:00:00Z" },
  { id: "3", title: "Metro Lisboa", amount: 30.00, category: "transport", date: "2025-04-25", note: "Monthly pass", created_at: "2025-04-25T07:30:00Z" },
  { id: "4", title: "Gym Membership", amount: 29.99, category: "health", date: "2025-04-24", created_at: "2025-04-24T09:00:00Z" },
  { id: "5", title: "Pizza — Telepizza", amount: 18.50, category: "food", date: "2025-04-22", created_at: "2025-04-22T20:00:00Z" },
  { id: "6", title: "Electricity Bill", amount: 78.40, category: "housing", date: "2025-04-20", created_at: "2025-04-20T11:00:00Z" },
  { id: "7", title: "Udemy Course", amount: 14.99, category: "education", date: "2025-04-18", note: "SwiftUI Masterclass", created_at: "2025-04-18T15:00:00Z" },
  { id: "8", title: "New T-shirt — Zara", amount: 25.99, category: "shopping", date: "2025-04-15", created_at: "2025-04-15T14:00:00Z" },
  { id: "9", title: "Coffee — Delta", amount: 3.50, category: "food", date: "2025-04-14", created_at: "2025-04-14T08:30:00Z" },
  { id: "10", title: "Amazon Order", amount: 42.00, category: "shopping", date: "2025-04-12", created_at: "2025-04-12T16:00:00Z" },
  { id: "11", title: "Doctor Visit", amount: 30.00, category: "health", date: "2025-04-10", created_at: "2025-04-10T10:00:00Z" },
  { id: "12", title: "Netflix", amount: 15.99, category: "entertainment", date: "2025-04-08", created_at: "2025-04-08T08:00:00Z" },
  { id: "13", title: "Lunch — Tasca", amount: 12.50, category: "food", date: "2025-04-07", created_at: "2025-04-07T13:00:00Z" },
  { id: "14", title: "Rent", amount: 750.00, category: "housing", date: "2025-04-01", note: "Monthly rent", created_at: "2025-04-01T09:00:00Z" },
  { id: "15", title: "Internet — NOS", amount: 39.99, category: "housing", date: "2025-04-01", created_at: "2025-04-01T09:30:00Z" },
  // March
  { id: "16", title: "Groceries", amount: 61.20, category: "food", date: "2025-03-28", created_at: "2025-03-28T10:00:00Z" },
  { id: "17", title: "Fuel", amount: 55.00, category: "transport", date: "2025-03-25", created_at: "2025-03-25T17:00:00Z" },
  { id: "18", title: "Rent", amount: 750.00, category: "housing", date: "2025-03-01", created_at: "2025-03-01T09:00:00Z" },
  { id: "19", title: "Gym", amount: 29.99, category: "health", date: "2025-03-01", created_at: "2025-03-01T09:00:00Z" },
  { id: "20", title: "Cinema", amount: 14.00, category: "entertainment", date: "2025-03-18", created_at: "2025-03-18T20:00:00Z" },
];
