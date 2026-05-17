export const dynamic = "force-dynamic"

import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyPassword, generateToken } from "@/lib/auth"
import { loginSchema } from "@/lib/validations"
import type { ApiResponse } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate input
    const validationResult = loginSchema.safeParse(body)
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

    const { email, password } = validationResult.data

    // Find user
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (!user) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Authentication failed",
          error: "Invalid email or password",
        },
        { status: 401 }
      )
    }

    // Verify password
    const isValid = await verifyPassword(password, user.password)
    if (!isValid) {
      return NextResponse.json<ApiResponse>(
        {
          success: false,
          message: "Authentication failed",
          error: "Invalid email or password",
        },
        { status: 401 }
      )
    }

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "USER_LOGIN",
        details: `User ${user.email} logged in`,
        userId: user.id,
      },
    })

    // Build response and set cookie directly on NextResponse so browser receives Set-Cookie
    const response = NextResponse.json<ApiResponse>({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    })

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Login error:", error)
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
