export const dynamic = "force-dynamic"

import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST() {
  try {
    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: "admin@adwexy.com" }
    })

    if (existingAdmin) {
      return NextResponse.json({
        success: true,
        message: "Admin user already exists",
        data: {
          email: "admin@adwexy.com",
          password: "msMTD4@6"
        }
      })
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash("msMTD4@6", 12)
    
    const admin = await prisma.user.create({
      data: {
        name: "Admin User",
        email: "admin@adwexy.com",
        password: hashedPassword,
        role: "ADMIN"
      }
    })

    // Create sample team members
    const teamMembers = [
      { name: "Sarah Johnson", email: "sarah@adwexy.com", role: "MANAGER" as const },
      { name: "Mike Chen", email: "mike@adwexy.com", role: "SALES" as const },
      { name: "Emily Davis", email: "emily@adwexy.com", role: "SALES" as const },
    ]

    for (const member of teamMembers) {
      const existingMember = await prisma.user.findUnique({
        where: { email: member.email }
      })
      
      if (!existingMember) {
        await prisma.user.create({
          data: {
            name: member.name,
            email: member.email,
            password: await bcrypt.hash("password123", 12),
            role: member.role
          }
        })
      }
    }

    // Get all users for lead assignment
    const users = await prisma.user.findMany()

    // Create sample leads
    const sampleLeads = [
      { name: "John Smith", email: "john@techcorp.com", phone: "+1 555-0101", company: "TechCorp Inc", message: "Interested in AI automation for our sales team", source: "Website", status: "NEW" as const },
      { name: "Lisa Wang", email: "lisa@innovate.io", phone: "+1 555-0102", company: "Innovate.io", message: "Need cybersecurity audit for our cloud infrastructure", source: "Referral", status: "CONTACTED" as const },
      { name: "Robert Brown", email: "robert@globalfin.com", phone: "+1 555-0103", company: "GlobalFin", message: "Looking for digital marketing services", source: "Google Ads", status: "QUALIFIED" as const },
      { name: "Amanda Green", email: "amanda@startup.co", phone: "+1 555-0104", company: "Startup.co", message: "Need a new website with e-commerce", source: "LinkedIn", status: "NEW" as const },
      { name: "David Lee", email: "david@enterprise.com", phone: "+1 555-0105", company: "Enterprise Solutions", message: "Cloud migration project inquiry", source: "Website", status: "WON" as const },
    ]

    for (const lead of sampleLeads) {
      const randomUser = users[Math.floor(Math.random() * users.length)]
      await prisma.lead.create({
        data: {
          ...lead,
          assignedToId: randomUser.id
        }
      })
    }

    // Create sample audits
    const sampleAudits = [
      { firstName: "Michael", lastName: "Thompson", email: "michael@acme.com", company: "Acme Corp", phone: "+1 555-0201", message: "Need security assessment", source: "Website", status: "PENDING" as const, priority: "HIGH" as const },
      { firstName: "Jennifer", lastName: "Wilson", email: "jennifer@retail.com", company: "Retail Plus", phone: "+1 555-0202", message: "SEO audit request", source: "Referral", status: "SCHEDULED" as const, priority: "MEDIUM" as const },
      { firstName: "Christopher", lastName: "Martinez", email: "chris@fintech.io", company: "FinTech Solutions", phone: "+1 555-0203", message: "AI readiness assessment", source: "Google", status: "IN_PROGRESS" as const, priority: "URGENT" as const },
    ]

    for (const audit of sampleAudits) {
      await prisma.audit.create({ data: audit })
    }

    // Create activity logs
    await prisma.activityLog.createMany({
      data: [
        { action: "User created", details: "Admin user was created", userId: admin.id },
        { action: "System initialized", details: "Database seeded with sample data", userId: admin.id },
      ]
    })

    // Create sample notifications
    await prisma.notification.createMany({
      data: [
        { title: "Welcome!", message: "Welcome to Adwexy Tech CRM", userId: admin.id },
        { title: "New Lead", message: "You have a new lead from TechCorp Inc", userId: admin.id },
        { title: "Audit Scheduled", message: "Security audit scheduled for Acme Corp", userId: admin.id, read: true },
      ]
    })

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        email: "admin@adwexy.com",
        password: "msMTD4@6"
      }
    })

  } catch (error) {
    console.error("Seed error:", error)
    return NextResponse.json({
      success: false,
      message: "Failed to seed database",
      error: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}
