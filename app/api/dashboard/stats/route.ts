export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import type { ApiResponse } from "@/lib/types"

interface DashboardStats {
  totalLeads: number
  newLeads: number
  wonLeads: number
  totalAudits: number
  pendingAudits: number
  totalUsers: number
  conversionRate: number
  leadsThisMonth: number
  auditsThisMonth: number
}

// GET /api/dashboard/stats - Get dashboard statistics
export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")?.value

    if (!token) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Unauthorized", error: "No token provided" },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Unauthorized", error: "Invalid token" },
        { status: 401 }
      )
    }

    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    // Get lead statistics
    const [totalLeads, newLeads, wonLeads, leadsThisMonth] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "NEW" } }),
      prisma.lead.count({ where: { status: "WON" } }),
      prisma.lead.count({ where: { createdAt: { gte: startOfMonth } } }),
    ])

    // Get audit statistics
    const [totalAudits, pendingAudits, auditsThisMonth] = await Promise.all([
      prisma.audit.count(),
      prisma.audit.count({ where: { status: "PENDING" } }),
      prisma.audit.count({ where: { createdAt: { gte: startOfMonth } } }),
    ])

    // Get user count
    const totalUsers = await prisma.user.count()

    // Calculate conversion rate
    const conversionRate = totalLeads > 0 ? (wonLeads / totalLeads) * 100 : 0

    const stats: DashboardStats = {
      totalLeads,
      newLeads,
      wonLeads,
      totalAudits,
      pendingAudits,
      totalUsers,
      conversionRate: Math.round(conversionRate * 10) / 10,
      leadsThisMonth,
      auditsThisMonth,
    }

    return NextResponse.json<ApiResponse<DashboardStats>>({
      success: true,
      message: "Dashboard stats retrieved successfully",
      data: stats,
    })
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch dashboard stats", error: String(error) },
      { status: 500 }
    )
  }
}
