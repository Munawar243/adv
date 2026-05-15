import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyPassword, setSession } from "@/lib/auth"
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

    // Create session
    await setSession({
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

    return NextResponse.json<ApiResponse>({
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
