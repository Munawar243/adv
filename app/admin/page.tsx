import { Suspense } from "react"
import { prisma } from "@/lib/prisma"
import { DashboardStats } from "@/components/admin/dashboard-stats"
import { RecentLeads } from "@/components/admin/recent-leads"
import { RecentActivity } from "@/components/admin/recent-activity"
import { LeadsByStatusChart } from "@/components/admin/leads-by-status-chart"
import { Skeleton } from "@/components/ui/skeleton"

async function getDashboardData() {
  const [
    totalLeads,
    newLeads,
    qualifiedLeads,
    wonLeads,
    totalAudits,
    pendingAudits,
    totalUsers,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.count({ where: { status: "QUALIFIED" } }),
    prisma.lead.count({ where: { status: "WON" } }),
    prisma.audit.count(),
    prisma.audit.count({ where: { status: "PENDING" } }),
    prisma.user.count(),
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

async function getRecentLeads() {
  return prisma.lead.findMany({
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

async function getRecentActivity() {
  return prisma.activityLog.findMany({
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

async function getLeadsByStatus() {
  const statuses = ["NEW", "CONTACTED", "QUALIFIED", "WON", "LOST"] as const
  const counts = await Promise.all(
    statuses.map(async (status) => ({
      status,
      count: await prisma.lead.count({ where: { status } }),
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
  const [stats, recentLeads, recentActivity, leadsByStatus] = await Promise.all([
    getDashboardData(),
    getRecentLeads(),
    getRecentActivity(),
    getLeadsByStatus(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your business.
        </p>
      </div>

      <Suspense fallback={<StatsLoading />}>
        <DashboardStats stats={stats} />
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
