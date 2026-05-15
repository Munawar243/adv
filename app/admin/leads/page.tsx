import { prisma } from "@/lib/prisma"
import { LeadsKanbanBoard } from "@/components/admin/leads-kanban-board"
import { LeadsHeader } from "@/components/admin/leads-header"

async function getLeads() {
  return prisma.lead.findMany({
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
  const [leads, users] = await Promise.all([getLeads(), getUsers()])

  return (
    <div className="space-y-6">
      <LeadsHeader users={users} />
      <LeadsKanbanBoard initialLeads={leads} users={users} />
    </div>
  )
}
