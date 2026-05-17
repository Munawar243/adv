import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { updateAuditSchema } from "@/lib/validations"
import type { ApiResponse, Audit } from "@/lib/types"

export const dynamic = "force-dynamic"

// GET /api/audits/[id] - Get a single audit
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

    const audit = await prisma.audit.findUnique({
      where: { id },
    })

    if (!audit) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Audit not found", error: "Audit not found" },
        { status: 404 }
      )
    }

    return NextResponse.json<ApiResponse<Audit>>({
      success: true,
      message: "Audit retrieved successfully",
      data: audit as Audit,
    })
  } catch (error) {
    console.error("Error fetching audit:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to fetch audit", error: String(error) },
      { status: 500 }
    )
  }
}

// PATCH /api/audits/[id] - Update an audit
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
    const validation = updateAuditSchema.safeParse(body)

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

    const existingAudit = await prisma.audit.findUnique({ where: { id } })
    if (!existingAudit) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Audit not found", error: "Audit not found" },
        { status: 404 }
      )
    }

    const audit = await prisma.audit.update({
      where: { id },
      data: validation.data,
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "AUDIT_UPDATED",
        details: `Audit updated: ${audit.firstName} ${audit.lastName} - Status: ${audit.status}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<Audit>>({
      success: true,
      message: "Audit updated successfully",
      data: audit as Audit,
    })
  } catch (error) {
    console.error("Error updating audit:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to update audit", error: String(error) },
      { status: 500 }
    )
  }
}

// DELETE /api/audits/[id] - Delete an audit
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

    // Only admins can delete audits
    if (payload.role !== "ADMIN") {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Forbidden", error: "Insufficient permissions" },
        { status: 403 }
      )
    }

    const audit = await prisma.audit.findUnique({ where: { id } })
    if (!audit) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Audit not found", error: "Audit not found" },
        { status: 404 }
      )
    }

    await prisma.audit.delete({ where: { id } })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "AUDIT_DELETED",
        details: `Audit deleted: ${audit.firstName} ${audit.lastName}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: "Audit deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting audit:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to delete audit", error: String(error) },
      { status: 500 }
    )
  }
}
