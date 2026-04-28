"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Expense, ExpenseFormData, Category } from "@/types";
import { MOCK_EXPENSES } from "@/lib/mock-data";

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (data: ExpenseFormData) => void;
  deleteExpense: (id: string) => void;
  updateExpense: (id: string, data: ExpenseFormData) => void;
}

const ExpenseContext = createContext<ExpenseContextType | null>(null);

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(MOCK_EXPENSES);

  const addExpense = useCallback((data: ExpenseFormData) => {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      title: data.title,
      amount: parseFloat(data.amount),
      category: data.category as Category,
      date: data.date,
      note: data.note,
      created_at: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const updateExpense = useCallback((id: string, data: ExpenseFormData) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              title: data.title,
              amount: parseFloat(data.amount),
              category: data.category as Category,
              date: data.date,
              note: data.note,
            }
          : e
      )
    );
  }, []);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, updateExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error("useExpenses must be used inside ExpenseProvider");
  return ctx;
}
