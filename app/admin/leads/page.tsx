import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { getSession } from "@/lib/auth"
import { LeadsKanbanBoard } from "@/components/admin/leads-kanban-board"
import { LeadsHeader } from "@/components/admin/leads-header"

async function getLeads(role: string, userId: string) {
  // SALES reps only see leads assigned to them
  const where = role === "SALES" ? { assignedToId: userId } : {}

  return prisma.lead.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      notes: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  })
}

async function getUsers() {
  return prisma.user.findMany({
    where: {
      role: {
        in: ["ADMIN", "MANAGER", "SALES"],
      },
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  })
}

export default async function LeadsPage() {
  const session = await getSession()
  if (!session) redirect("/auth/login")

  const [leads, users] = await Promise.all([
    getLeads(session.role, session.userId),
    getUsers(),
  ])

  return (
    <div className="space-y-6">
      <LeadsHeader users={users} role={session.role} />
      <LeadsKanbanBoard initialLeads={leads} users={users} />
    </div>
  )
}
