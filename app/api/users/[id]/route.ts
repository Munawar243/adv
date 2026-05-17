export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { updateUserSchema } from "@/lib/validations"
import type { ApiResponse, User } from "@/lib/types"

// GET /api/users/[id] - Get a single user
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Users can only view their own profile, admins/managers can view all
    if (payload.userId !== id && !["ADMIN", "MANAGER"].includes(payload.role)) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Insufficient permissions" },
        { status: 403 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id },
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
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "User not found", error: "User not found" },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse<User>>({
      success: true,
      message: "User retrieved successfully",
      data: user as User,
    })
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch user", error: String(error) },
      { status: 500 }
    )
  }
}

// PATCH /api/users/[id] - Update a user
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Users can update their own profile (name, email), admins can update anyone
    const canUpdateRole = payload.role === "ADMIN"
    const canUpdate = payload.userId === id || payload.role === "ADMIN"

    if (!canUpdate) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Insufficient permissions" },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validation = updateUserSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json<ApiResponse<null>>(
        {
          success: false,
          message: "Validation failed",
          error: validation.error.errors.map((e) => e.message).join(", "),
        },
        { status: 400 }
      )
    }

    // Remove role from update if user is not admin
    const updateData = { ...validation.data }
    if (!canUpdateRole && updateData.role) {
      delete updateData.role
    }

    const existingUser = await prisma.user.findUnique({ where: { id } })
    if (!existingUser) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "User not found", error: "User not found" },
        { status: 404 }
      )
    }

    // Check if email is being changed and if it's already taken
    if (updateData.email && updateData.email !== existingUser.email) {
      const emailTaken = await prisma.user.findUnique({ where: { email: updateData.email } })
      if (emailTaken) {
        return NextResponse.json<ApiResponse<null>>(
          { success: false, message: "Email already exists", error: "Email already in use" },
          { status: 409 }
        )
      }
    }

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "USER_UPDATED",
        details: `User updated: ${user.name} (${user.email})`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<User>>({
      success: true,
      message: "User updated successfully",
      data: user as User,
    })
  } catch (error) {
    console.error("Error updating user:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to update user", error: String(error) },
      { status: 500 }
    )
  }
}

// DELETE /api/users/[id] - Delete a user
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Only admins can delete users
    if (payload.role !== "ADMIN") {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Only admins can delete users" },
        { status: 403 }
      )
    }

    // Prevent self-deletion
    if (payload.userId === id) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Cannot delete yourself", error: "Self-deletion not allowed" },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({ where: { id } })
    if (!user) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "User not found", error: "User not found" },
        { status: 404 }
      )
    }

    await prisma.user.delete({ where: { id } })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "USER_DELETED",
        details: `User deleted: ${user.name} (${user.email})`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: "User deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting user:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to delete user", error: String(error) },
      { status: 500 }
    )
  }
}
