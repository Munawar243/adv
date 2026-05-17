export const dynamic = "force-dynamic"

import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { ApiResponse } from "@/lib/types"

export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Not authenticated",
          error: "Please log in to continue",
        },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "User not found",
          error: "User account does not exist",
        },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      message: "User retrieved successfully",
      data: { user },
    })
  } catch (error) {
    console.error("Get user error:", error)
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
