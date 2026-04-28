"use client";

import { useState, useMemo } from "react";
import { useExpenses } from "@/components/ExpenseStore";
import ExpenseModal from "@/components/ExpenseModal";
import { CATEGORIES, Expense, Category } from "@/types";

export default function ExpensesPage() {
  const { expenses, deleteExpense } = useExpenses();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<Category | "all">("all");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  const filtered = useMemo(() => {
    return expenses
      .filter((e) => {
        const matchSearch = e.title.toLowerCase().includes(search.toLowerCase());
        const matchCat = filterCat === "all" || e.category === filterCat;
        return matchSearch && matchCat;
      })
      .sort((a, b) => {
        if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
        return b.amount - a.amount;
      });
  }, [expenses, search, filterCat, sortBy]);

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  const handleEdit = (expense: Expense) => {
    setEditing(expense);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditing(null);
  };

  return (
    <div className="p-8 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Expenses</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            {filtered.length} entries · Total: <strong className="text-white">€{total.toFixed(2)}</strong>
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Add Expense
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: "240px", width: "auto" }}
        />
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value as Category | "all")}
          style={{ width: "auto" }}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.icon} {c.label}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "date" | "amount")}
          style={{ width: "auto" }}
        >
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {/* Table header */}
        <div
          className="grid grid-cols-12 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}
        >
          <div className="col-span-5">Title</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-2 text-right">Amount</div>
          <div className="col-span-1" />
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center" style={{ color: "var(--muted)" }}>
            <p className="text-4xl mb-3">💸</p>
            <p>No expenses found</p>
          </div>
        ) : (
          <div>
            {filtered.map((e) => {
              const cat = CATEGORIES.find((c) => c.value === e.category);
              return (
                <div
                  key={e.id}
                  className="grid grid-cols-12 px-5 py-3.5 items-center hover:bg-white/2 transition-colors group"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <div className="col-span-5 flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0"
                      style={{ background: `${cat?.color}18` }}
                    >
                      {cat?.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{e.title}</p>
                      {e.note && <p className="text-xs" style={{ color: "var(--muted)" }}>{e.note}</p>}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span
                      className="text-xs px-2 py-0.5 rounded-md"
                      style={{ background: `${cat?.color}18`, color: cat?.color }}
                    >
                      {cat?.label}
                    </span>
                  </div>
                  <div className="col-span-2 text-sm" style={{ color: "var(--muted)" }}>
                    {new Date(e.date).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" })}
                  </div>
                  <div className="col-span-2 text-right font-semibold text-white text-sm">
                    €{e.amount.toFixed(2)}
                  </div>
                  <div className="col-span-1 flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(e)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                      style={{ color: "var(--muted)" }}
                      title="Edit"
                    >
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteExpense(e.id)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-500/10 transition-colors"
                      style={{ color: "var(--muted)" }}
                      title="Delete"
                    >
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showModal && <ExpenseModal onClose={handleClose} editing={editing} />}
    </div>
  );
}
