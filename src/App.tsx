import { useEffect, useState } from "react"
import type { User } from "firebase/auth"
import AuthPage from "./pages/AuthPage"
import DashboardPage from "./pages/DashboardPage"
import { logout, subscribeToAuth } from "./services/auth"

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuth((firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) return <p>Loading...</p>

  if (!user) return <AuthPage />

  return (
  <DashboardPage
    userId={user.uid}
    userEmail={user.email}
    onLogout={logout}
  />
)
}

export default App