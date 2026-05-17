export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { verifyToken } from "@/lib/auth"
import { leadNoteSchema } from "@/lib/validations"
import type { ApiResponse, LeadNote } from "@/lib/types"

// POST /api/leads/[id]/notes - Add a note to a lead
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: leadId } = await params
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
    const validation = leadNoteSchema.safeParse(body)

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

    // Check if lead exists
    const lead = await prisma.lead.findUnique({ where: { id: leadId } })
    if (!lead) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: "Lead not found", error: "Lead not found" },
        { status: 404 }
      )
    }

    const note = await prisma.leadNote.create({
      data: {
        leadId,
        userId: payload.userId,
        note: validation.data.note,
      },
      include: {
        user: { select: { id: true, name: true } },
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "NOTE_ADDED",
        details: `Note added to lead: ${lead.name}`,
        userId: payload.userId,
      },
    })

    return NextResponse.json<ApiResponse<LeadNote>>(
      {
        success: true,
        message: "Note added successfully",
        data: note as LeadNote,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error adding note:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to add note", error: String(error) },
      { status: 500 }
    )
  }
}
