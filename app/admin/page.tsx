import { Suspense } from "react"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { getSession } from "@/lib/auth"
import { ROLE_LABELS } from "@/lib/role-config"
import { DashboardStats } from "@/components/admin/dashboard-stats"
import { RecentLeads } from "@/components/admin/recent-leads"
import { RecentActivity } from "@/components/admin/recent-activity"
import { LeadsByStatusChart } from "@/components/admin/leads-by-status-chart"
import { Skeleton } from "@/components/ui/skeleton"
import type { UserRole } from "@/lib/types"

async function getDashboardData(role: UserRole, userId: string) {
  // SALES reps only see their own leads; ADMIN/MANAGER see everything
  const leadWhere = role === "SALES" ? { assignedToId: userId } : {}

  const [
    totalLeads,
    newLeads,
    qualifiedLeads,
    wonLeads,
    totalAudits,
    pendingAudits,
    totalUsers,
  ] = await Promise.all([
    prisma.lead.count({ where: leadWhere }),
    prisma.lead.count({ where: { ...leadWhere, status: "NEW" } }),
    prisma.lead.count({ where: { ...leadWhere, status: "QUALIFIED" } }),
    prisma.lead.count({ where: { ...leadWhere, status: "WON" } }),
    role === "USER" ? Promise.resolve(0) : prisma.audit.count(),
    role === "USER" ? Promise.resolve(0) : prisma.audit.count({ where: { status: "PENDING" } }),
    role === "ADMIN" ? prisma.user.count() : Promise.resolve(0),
  ])

  const conversionRate = totalLeads > 0 ? (wonLeads / totalLeads) * 100 : 0

  return {
    totalLeads,
    newLeads,
    qualifiedLeads,
    wonLeads,
    totalAudits,
    pendingAudits,
    totalUsers,
    conversionRate,
  }
}

async function getRecentLeads(role: UserRole, userId: string) {
  const where = role === "SALES" ? { assignedToId: userId } : {}

  return prisma.lead.findMany({
    where,
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  })
}

async function getRecentActivity(role: UserRole, userId: string) {
  const where = role === "SALES" || role === "USER" ? { userId } : {}

  return prisma.activityLog.findMany({
    where,
    take: 10,
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  })
}

async function getLeadsByStatus(role: UserRole, userId: string) {
  const where = role === "SALES" ? { assignedToId: userId } : {}
  const statuses = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"] as const
  const counts = await Promise.all(
    statuses.map(async (status) => ({
      status,
      count: await prisma.lead.count({ where: { ...where, status } }),
    }))
  )
  return counts
}

function StatsLoading() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {[...Array(4)].map((_, i) => (
        <Skeleton key={i} className="h-32 rounded-xl" />
      ))}
    </div>
  )
}

function ChartLoading() {
  return <Skeleton className="h-80 rounded-xl" />
}

function ListLoading() {
  return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <Skeleton key={i} className="h-16 rounded-lg" />
      ))}
    </div>
  )
}

export default async function AdminDashboardPage() {
  const session = await getSession()
  if (!session) redirect("/auth/login")

  const role = session.role
  const userId = session.userId
  const userName = session.email.split("@")[0]

  const [stats, recentLeads, recentActivity, leadsByStatus] = await Promise.all([
    getDashboardData(role, userId),
    role !== "USER" ? getRecentLeads(role, userId) : Promise.resolve([]),
    getRecentActivity(role, userId),
    role !== "USER" ? getLeadsByStatus(role, userId) : Promise.resolve([]),
  ])

  // USER role sees a simplified welcome view
  if (role === "USER") {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
          <p className="text-muted-foreground">
            You are signed in as a {ROLE_LABELS[role]}. Contact an administrator to request additional access.
          </p>
        </div>

        <Suspense fallback={<ListLoading />}>
          <RecentActivity activities={recentActivity} />
        </Suspense>
      </div>
    )
  }

  // SALES role sees their own leads data
  // MANAGER role sees all leads + audits data
  // ADMIN role sees everything including user management stats
  const dashboardSubtitle =
    role === "SALES"
      ? "Here are your assigned leads and activity."
      : role === "MANAGER"
        ? "Here is an overview of leads and audits."
        : "Here is an overview of your business."

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">{dashboardSubtitle}</p>
      </div>

      <Suspense fallback={<StatsLoading />}>
        <DashboardStats stats={stats} role={role} />
      </Suspense>

      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<ChartLoading />}>
          <LeadsByStatusChart data={leadsByStatus} />
        </Suspense>

        <Suspense fallback={<ListLoading />}>
          <RecentActivity activities={recentActivity} />
        </Suspense>
      </div>

      <Suspense fallback={<ListLoading />}>
        <RecentLeads leads={recentLeads} />
      </Suspense>
    </div>
  )
}
