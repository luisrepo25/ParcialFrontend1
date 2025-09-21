"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DashboardView } from "@/features/dashboard"

export default function DashboardPage() {
  return (
    <AppLayout>
      <DashboardView />
    </AppLayout>
  )
}
