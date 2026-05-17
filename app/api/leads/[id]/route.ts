export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { updateLeadSchema } from "@/lib/validations"
import type { ApiResponse, Lead } from "@/lib/types"

// GET /api/leads/[id] - Get a single lead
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

    const lead = await prisma.lead.findUnique({
      where: { id },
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
    })

    if (!lead) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Lead not found", error: "Lead not found" },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse<Lead>>({
      success: true,
      message: "Lead retrieved successfully",
      data: lead as Lead,
    })
  } catch (error) {
    console.error("Error fetching lead:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch lead", error: String(error) },
      { status: 500 }
    )
  }
}

// PATCH /api/leads/[id] - Update a lead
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

    const body = await request.json()
    const validation = updateLeadSchema.safeParse(body)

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

    const existingLead = await prisma.lead.findUnique({ where: { id } })
    if (!existingLead) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Lead not found", error: "Lead not found" },
        { status: 404 }
      )
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: validation.data,
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "LEAD_UPDATED",
        details: `Lead updated: ${lead.name} - Status: ${lead.status}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<Lead>>({
      success: true,
      message: "Lead updated successfully",
      data: lead as Lead,
    })
  } catch (error) {
    console.error("Error updating lead:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to update lead", error: String(error) },
      { status: 500 }
    )
  }
}

// DELETE /api/leads/[id] - Delete a lead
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

    // Only admins and managers can delete leads
    if (!["ADMIN", "MANAGER"].includes(payload.role)) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Insufficient permissions" },
        { status: 403 }
      )
    }

    const lead = await prisma.lead.findUnique({ where: { id } })
    if (!lead) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Lead not found", error: "Lead not found" },
        { status: 404 }
      )
    }

    await prisma.lead.delete({ where: { id } })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "LEAD_DELETED",
        details: `Lead deleted: ${lead.name}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: "Lead deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting lead:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to delete lead", error: String(error) },
      { status: 500 }
    )
  }
}
