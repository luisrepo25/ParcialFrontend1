"use client"

import type * as React from "react"

type UserRole = "admin" | "guardia" | "copropietario" | "inquilino"

interface RoleGuardProps {
  allowedRoles: UserRole[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

// Mock current user - in real app this would come from auth context
const getCurrentUser = () => ({
  role: "admin" as UserRole,
  name: "Admin Usuario",
})

export function RoleGuard({ allowedRoles, children, fallback = null }: RoleGuardProps) {
  const user = getCurrentUser()

  if (!allowedRoles.includes(user.role)) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
