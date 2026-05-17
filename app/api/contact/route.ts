export const dynamic = "force-dynamic"

import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { contactFormSchema } from "@/lib/validations"
import type { ApiResponse, Lead } from "@/lib/types"

// POST /api/contact - Submit a contact form (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = contactFormSchema.safeParse(body)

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

    // Create a lead from the contact form submission
    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        company,
        message,
        source: source || "Contact Form",
        status: "NEW",
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        action: "CONTACT_SUBMITTED",
        details: `Contact form submitted by: ${name} (${email})`,
      },
    })

    return NextResponse.json<ApiResponse<Lead>>(
      {
        success: true,
        message: "Thank you for contacting us! We will get back to you soon.",
        data: lead as Lead,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: "Failed to submit contact form", error: String(error) },
      { status: 500 }
    )
  }
}
