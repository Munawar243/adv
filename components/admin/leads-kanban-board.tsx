"use client"

import { useState } from "react"
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { toast } from "sonner"
import { KanbanColumn } from "./kanban-column"
import { LeadCard } from "./lead-card"
import { LeadDetailModal } from "./lead-detail-modal"
import type { Lead, User, LeadNote, LeadStatus } from "@/lib/types"

interface LeadsKanbanBoardProps {
  initialLeads: (Lead & {
    assignedTo: Pick<User, "id" | "name" | "email"> | null
    notes: (LeadNote & { user: Pick<User, "id" | "name"> })[]
  })[]
  users: Pick<User, "id" | "name" | "email" | "role">[]
}

const columns: { id: LeadStatus; title: string; color: string }[] = [
  { id: "NEW", title: "New", color: "bg-blue-500" },
  { id: "CONTACTED", title: "Contacted", color: "bg-yellow-500" },
  { id: "QUALIFIED", title: "Qualified", color: "bg-purple-500" },
  { id: "WON", title: "Won", color: "bg-green-500" },
  { id: "LOST", title: "Lost", color: "bg-red-500" },
]

export function LeadsKanbanBoard({ initialLeads, users }: LeadsKanbanBoardProps) {
  const [leads, setLeads] = useState(initialLeads)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [selectedLead, setSelectedLead] = useState<typeof leads[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const getLeadsByStatus = (status: LeadStatus) => {
    return leads.filter((lead) => lead.status === status)
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const activeLeadId = active.id as string
    const overId = over.id as string

    // Check if dropped on a column
    const targetColumn = columns.find((col) => col.id === overId)
    if (targetColumn) {
      const activeLead = leads.find((l) => l.id === activeLeadId)
      if (activeLead && activeLead.status !== targetColumn.id) {
        // Update lead status
        await updateLeadStatus(activeLeadId, targetColumn.id)
      }
      return
    }

    // Check if dropped on another lead
    const overLead = leads.find((l) => l.id === overId)
    if (overLead) {
      const activeLead = leads.find((l) => l.id === activeLeadId)
      if (activeLead && activeLead.status !== overLead.status) {
        // Update lead status to match the target lead's column
        await updateLeadStatus(activeLeadId, overLead.status)
      }
    }
  }

  const updateLeadStatus = async (leadId: string, newStatus: LeadStatus) => {
    // Optimistic update
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      )
    )

    try {
      const response = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      const data = await response.json()

      if (!data.success) {
        // Revert on error
        setLeads(initialLeads)
        toast.error("Failed to update lead status")
      } else {
        toast.success(`Lead moved to ${newStatus.toLowerCase()}`)
      }
    } catch {
      setLeads(initialLeads)
      toast.error("Failed to update lead status")
    }
  }

  const handleLeadClick = (lead: typeof leads[0]) => {
    setSelectedLead(lead)
    setIsModalOpen(true)
  }

  const handleLeadUpdate = (updatedLead: typeof leads[0]) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === updatedLead.id ? updatedLead : lead))
    )
    setSelectedLead(updatedLead)
  }

  const handleLeadDelete = (leadId: string) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== leadId))
    setIsModalOpen(false)
    setSelectedLead(null)
  }

  const activeLead = activeId ? leads.find((l) => l.id === activeId) : null

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => {
            const columnLeads = getLeadsByStatus(column.id)
            return (
              <KanbanColumn
                key={column.id}
                id={column.id}
                title={column.title}
                color={column.color}
                count={columnLeads.length}
              >
                <SortableContext
                  items={columnLeads.map((l) => l.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {columnLeads.map((lead) => (
                    <LeadCard
                      key={lead.id}
                      lead={lead}
                      onClick={() => handleLeadClick(lead)}
                    />
                  ))}
                </SortableContext>
              </KanbanColumn>
            )
          })}
        </div>

        <DragOverlay>
          {activeLead && (
            <LeadCard lead={activeLead} onClick={() => {}} isDragging />
          )}
        </DragOverlay>
      </DndContext>

      <LeadDetailModal
        lead={selectedLead}
        users={users}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedLead(null)
        }}
        onUpdate={handleLeadUpdate}
        onDelete={handleLeadDelete}
      />
    </>
  )
}
