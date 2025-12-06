"use client"

import { useState } from "react"
import { AuthPage } from "@/components/auth-page"
import { DashboardPage } from "@/components/dashboard-page"

export default function Page() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState("")

  const handleLogin = (email: string) => {
    setUserEmail(email)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setUserEmail("")
    setIsAuthenticated(false)
  }

  return (
    <main className="min-h-screen bg-background">
      {!isAuthenticated ? (
        <AuthPage onLogin={handleLogin} />
      ) : (
        <DashboardPage userEmail={userEmail} onLogout={handleLogout} />
      )}
    </main>
  )
}
