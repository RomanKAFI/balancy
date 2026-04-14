import { useEffect, useMemo, useState } from "react"
import { getFixedExpenses, getIncomes, getMonthlyExpenses } from "../services/finance"
import type { FixedExpense, Income, MonthlyExpense } from "../types/finance"

type DashboardPageProps = {
  userId: string
  userEmail?: string | null
  onLogout: () => void
}

export default function DashboardPage({
  userId,
  userEmail,
  onLogout,
}: DashboardPageProps) {
  const [incomes, setIncomes] = useState<Income[]>([])
  const [fixedExpenses, setFixedExpenses] = useState<FixedExpense[]>([])
  const [monthlyExpenses, setMonthlyExpenses] = useState<MonthlyExpense[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [incomeData, fixedData, monthlyData] = await Promise.all([
          getIncomes(userId),
          getFixedExpenses(userId),
          getMonthlyExpenses(userId),
        ])

        setIncomes(incomeData)
        setFixedExpenses(fixedData)
        setMonthlyExpenses(monthlyData)
      } catch (error) {
        console.error("Failed to load finance data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [userId])

  const totalIncome = useMemo(() => {
    return incomes.reduce((sum, item) => sum + item.amount, 0)
  }, [incomes])

  const totalFixedExpenses = useMemo(() => {
    return fixedExpenses.reduce((sum, item) => sum + item.amount, 0)
  }, [fixedExpenses])

  const totalMonthlyExpenses = useMemo(() => {
    return monthlyExpenses.reduce((sum, item) => sum + item.amount, 0)
  }, [monthlyExpenses])

  const remainingBalance = useMemo(() => {
    return totalIncome - totalFixedExpenses - totalMonthlyExpenses
  }, [totalIncome, totalFixedExpenses, totalMonthlyExpenses])

  if (loading) {
    return <p style={{ padding: 24 }}>Loading dashboard...</p>
  }

  return (
    <div style={{ minHeight: "100vh", padding: 24, background: "#f5f5f5" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>Balansy</h1>
          <p style={{ margin: "8px 0 0", color: "#666" }}>
            {userEmail ?? "User"}
          </p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <main style={{ maxWidth: 900, margin: "0 auto" }}>
        <section
          style={{
            background: "white",
            borderRadius: 16,
            padding: 32,
            marginBottom: 24,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, color: "#666" }}>Remaining Balance</p>
          <h2
            style={{
              margin: "12px 0 0",
              fontSize: 40,
              color: remainingBalance < 0 ? "red" : "#111",
            }}
          >
            ${remainingBalance.toFixed(2)}
          </h2>
        </section>

        <section
          style={{
            display: "grid",
            gap: 16,
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              cursor: "pointer",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Income</h3>
            <p style={{ color: "#666", marginBottom: 8 }}>
              Manage income records
            </p>
            <strong>${totalIncome.toFixed(2)}</strong>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              cursor: "pointer",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Fixed Expenses</h3>
            <p style={{ color: "#666", marginBottom: 8 }}>
              Manage recurring payments
            </p>
            <strong>${totalFixedExpenses.toFixed(2)}</strong>
          </div>

          <div
            style={{
              background: "white",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              cursor: "pointer",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Monthly Expenses</h3>
            <p style={{ color: "#666", marginBottom: 8 }}>
              Track monthly spending
            </p>
            <strong>${totalMonthlyExpenses.toFixed(2)}</strong>
          </div>
        </section>
      </main>
    </div>
  )
}