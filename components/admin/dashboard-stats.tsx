"use client"

import { motion } from "framer-motion"
import { Users, Target, Trophy, ClipboardList, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DashboardStats } from "@/lib/types"
import type { UserRole } from "@/lib/types"

interface DashboardStatsProps {
  stats: DashboardStats
  role?: UserRole
}

const statCards = [
  {
    key: "totalLeads",
    title: "Total Leads",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    trend: "+12%",
    trendUp: true,
    visibleTo: ["ADMIN", "MANAGER", "SALES"] as UserRole[],
  },
  {
    key: "qualifiedLeads",
    title: "Qualified Leads",
    icon: Target,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    trend: "+8%",
    trendUp: true,
    visibleTo: ["ADMIN", "MANAGER", "SALES"] as UserRole[],
  },
  {
    key: "wonLeads",
    title: "Won Deals",
    icon: Trophy,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    trend: "+15%",
    trendUp: true,
    visibleTo: ["ADMIN", "MANAGER", "SALES"] as UserRole[],
  },
  {
    key: "pendingAudits",
    title: "Pending Audits",
    icon: ClipboardList,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    trend: "-5%",
    trendUp: false,
    visibleTo: ["ADMIN", "MANAGER"] as UserRole[],
  },
]

export function DashboardStats({ stats, role = "ADMIN" }: DashboardStatsProps) {
  const visibleCards = statCards.filter((card) => card.visibleTo.includes(role))

  return (
    <div className={`grid gap-4 md:grid-cols-2 lg:grid-cols-${Math.min(visibleCards.length, 4)}`}>
      {visibleCards.map((card, index) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <card.icon className={`size-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {stats[card.key as keyof DashboardStats]}
              </div>
              <div className="flex items-center gap-1 mt-1">
                {card.trendUp ? (
                  <TrendingUp className="size-4 text-green-500" />
                ) : (
                  <TrendingDown className="size-4 text-red-500" />
                )}
                <span
                  className={`text-xs ${
                    card.trendUp ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {card.trend}
                </span>
                <span className="text-xs text-muted-foreground">from last month</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
