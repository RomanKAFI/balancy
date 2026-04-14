import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore"
import { db } from "./firebase"
import type {
  Income,
  FixedExpense,
  MonthlyExpense,
} from "../types/finance"

export const getIncomes = async (userId: string): Promise<Income[]> => {
  const q = query(collection(db, "incomes"), where("userId", "==", userId))
  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Income, "id">),
  }))
}

export const getFixedExpenses = async (
  userId: string
): Promise<FixedExpense[]> => {
  const q = query(
    collection(db, "fixedExpenses"),
    where("userId", "==", userId)
  )
  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<FixedExpense, "id">),
  }))
}

export const getMonthlyExpenses = async (
  userId: string
): Promise<MonthlyExpense[]> => {
  const q = query(
    collection(db, "monthlyExpenses"),
    where("userId", "==", userId)
  )
  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<MonthlyExpense, "id">),
  }))
}