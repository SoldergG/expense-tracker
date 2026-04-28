import Sidebar from "@/components/Sidebar";
import { ExpenseProvider } from "@/components/ExpenseStore";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ExpenseProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 ml-60 min-h-screen" style={{ background: "var(--bg)" }}>
          {children}
        </main>
      </div>
    </ExpenseProvider>
  );
}
