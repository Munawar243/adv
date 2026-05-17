export const dynamic = "force-dynamic"

import { NextResponse } from "next/server"
import { clearSession, getSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { ApiResponse } from "@/lib/types"

export async function POST() {
  try {
    const session = await getSession()

    if (session) {
      // Log activity
      await prisma.activityLog.create({
        data: {
          action: "USER_LOGOUT",
          details: `User ${session.email} logged out`,
          userId: session.userId,
        },
      })
    }

    await clearSession()

    return NextResponse.json<ApiResponse>({
      success: true,
      message: "Logged out successfully",
    })
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: "Internal server error",
        error: "An unexpected error occurred",
      },
      { status: 500 }
    )
  }
}
