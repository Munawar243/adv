export const dynamic = "force-dynamic"

import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { hashPassword, generateToken } from "@/lib/auth"
import { createUserSchema } from "@/lib/validations"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate input
    const validationResult = createUserSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Validation failed",
          error: validationResult.error.errors[0]?.message || "Invalid input",
        },
        { status: 400 }
      )
    }

    const { name, email, password } = validationResult.data
    const phone = body.phone || null

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Registration failed",
          error: "An account with this email already exists",
        },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        phone,
        password: hashedPassword,
        role: "USER",
      },
    })

    // Generate token and create session via cookie on response
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "USER_SIGNUP",
        details: `New user ${user.email} registered`,
        userId: user.id,
      },
    })

    // Create welcome notification
    await prisma.notification.create({
      data: {
        title: "Welcome to Adwexy!",
        message: "Your account has been created successfully. Explore your dashboard to get started.",
        userId: user.id,
      },
    })

    const response = NextResponse.json<ApiResponse>(
      {
        success: true,
        message: "Account created successfully",
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      },
      { status: 201 }
    )

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    })

    return response
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        message: "Internal server error",
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      },
      { status: 500 }
    )
  }
}
