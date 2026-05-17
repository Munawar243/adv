export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { createAuditSchema } from "@/lib/validations"
import type { ApiResponse, Audit } from "@/lib/types"

// GET /api/audits - Get all audits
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
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")

    const audits = await prisma.audit.findMany({
      where: {
        ...(status && { status: status as any }),
        ...(priority && { priority: priority as any }),
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json<ApiResponse<Audit[]>>({
      success: true,
      message: "Audits retrieved successfully",
      data: audits as Audit[],
    })
  } catch (error) {
    console.error("Error fetching audits:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch audits", error: String(error) },
      { status: 500 }
    )
  }
}

// POST /api/audits - Create a new audit request (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = createAuditSchema.safeParse(body)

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

    const { firstName, lastName, email, company, phone, message, source } = validation.data

    const audit = await prisma.audit.create({
      data: {
        firstName,
        lastName,
        email,
        company,
        phone,
        message,
        source: source || "Website",
        status: "PENDING",
        priority: "MEDIUM",
      },
    })

    // Also create a lead from the audit request for the conversion funnel
    await prisma.lead.create({
      data: {
        name: `${firstName} ${lastName}`,
        email,
        phone,
        company,
        message,
        source: `Audit Request - ${source || "Website"}`,
        status: "NEW",
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "AUDIT_REQUESTED",
        details: `New audit request from: ${firstName} ${lastName} (${email})`,
      },
    })

    return NextResponse.json<ApiResponse<Audit>>(
      {
        success: true,
        message: "Audit request submitted successfully",
        data: audit as Audit,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating audit:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to submit audit request", error: String(error) },
      { status: 500 }
    )
  }
}
