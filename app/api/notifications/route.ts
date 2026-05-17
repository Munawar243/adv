export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import type { ApiResponse, Notification } from "@/lib/types"

// GET /api/notifications - Get notifications for current user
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
    const unreadOnly = searchParams.get("unreadOnly") === "true"

    const notifications = await prisma.notification.findMany({
      where: {
        userId: payload.userId,
        ...(unreadOnly && { read: false }),
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    })

    return NextResponse.json<ApiResponse<Notification[]>>({
      success: true,
      message: "Notifications retrieved successfully",
      data: notifications as Notification[],
    })
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch notifications", error: String(error) },
      { status: 500 }
    )
  }
}

// PATCH /api/notifications - Mark all notifications as read
export async function PATCH(request: NextRequest) {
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

    await prisma.notification.updateMany({
      where: {
        userId: payload.userId,
        read: false,
      },
      data: { read: true },
    })

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: "All notifications marked as read",
    })
  } catch (error) {
    console.error("Error marking notifications as read:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to mark notifications as read", error: String(error) },
      { status: 500 }
    )
  }
}
