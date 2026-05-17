export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { createLeadSchema } from "@/lib/validations"
import type { ApiResponse, Lead } from "@/lib/types"

// GET /api/leads - Get all leads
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
    const assignedTo = searchParams.get("assignedTo")

    const leads = await prisma.lead.findMany({
      where: {
        ...(status && { status: status as any }),
        ...(assignedTo && { assignedToId: assignedTo }),
      },
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
        notes: {
          include: {
            user: { select: { id: true, name: true } },
          },
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json<ApiResponse<Lead[]>>({
      success: true,
      message: "Leads retrieved successfully",
      data: leads as Lead[],
    })
  } catch (error) {
    console.error("Error fetching leads:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch leads", error: String(error) },
      { status: 500 }
    )
  }
}

// POST /api/leads - Create a new lead (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = createLeadSchema.safeParse(body)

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

    const { name, email, phone, company, message, source } = validation.data

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        company,
        message,
        source: source || "Website",
        status: "NEW",
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "LEAD_CREATED",
        details: `New lead created: ${name} (${email})`,
      },
    })

    return NextResponse.json<ApiResponse<Lead>>(
      {
        success: true,
        message: "Lead created successfully",
        data: lead as Lead,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error creating lead:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to create lead", error: String(error) },
      { status: 500 }
    )
  }
}
