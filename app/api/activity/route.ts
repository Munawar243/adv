export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import type { ApiResponse, ActivityLog } from "@/lib/types"

// GET /api/activity - Get activity logs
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

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "50")

    const activityLogs = await prisma.activityLog.findMany({
      include: {
        user: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
      take: Math.min(limit, 100),
    })

    return NextResponse.json<ApiResponse<ActivityLog[]>>({
      success: true,
      message: "Activity logs retrieved successfully",
      data: activityLogs as ActivityLog[],
    })
  } catch (error) {
    console.error("Error fetching activity logs:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch activity logs", error: String(error) },
      { status: 500 }
    )
  }
}
