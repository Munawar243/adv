export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken, hashPassword } from "@/lib/auth"
import { createUserSchema } from "@/lib/validations"
import type { ApiResponse, User } from "@/lib/types"

// GET /api/users - Get all users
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

    // Only admins and managers can view all users
    if (!["ADMIN", "MANAGER"].includes(payload.role)) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Insufficient permissions" },
        { status: 403 }
      )
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json<ApiResponse<User[]>>({
      success: true,
      message: "Users retrieved successfully",
      data: users as User[],
    })
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch users", error: String(error) },
      { status: 500 }
    )
  }
}

// POST /api/users - Create a new user (admin only)
export async function POST(request: NextRequest) {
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

    // Only admins can create users
    if (payload.role !== "ADMIN") {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Only admins can create users" },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validation = createUserSchema.safeParse(body)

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

    const { name, email, password, phone, role } = validation.data

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Email already exists", error: "Email already in use" },
        { status: 409 }
      )
    }

    const hashedPassword = await hashPassword(password)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        password: hashedPassword,
        role: role || "USER",
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "USER_CREATED",
        details: `New user created: ${name} (${email}) - Role: ${role || "USER"}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<User>>(
      {
        success: true,
        message: "User created successfully",
        data: user as User,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating user:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to create user", error: String(error) },
      { status: 500 }
    )
  }
}
