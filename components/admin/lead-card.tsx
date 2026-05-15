"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { formatDistanceToNow } from "date-fns"
import { Mail, Building, MessageSquare, User, GripVertical } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { Lead, User as UserType, LeadNote } from "@/lib/types"

interface LeadCardProps {
  lead: Lead & {
    assignedTo: Pick<UserType, "id" | "name" | "email"> | null
    notes: (LeadNote & { user: Pick<UserType, "id" | "name"> })[]
  }
  onClick: () => void
  isDragging?: boolean
}

export function LeadCard({ lead, onClick, isDragging }: LeadCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: lead.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "p-3 rounded-lg bg-card border border-border hover:border-primary/50 cursor-pointer transition-all group",
        (isDragging || isSortableDragging) && "opacity-50 shadow-lg scale-105",
        isDragging && "ring-2 ring-primary"
      )}
      onClick={onClick}
    >
      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="size-4 text-muted-foreground" />
      </div>

      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar className="size-9 shrink-0">
          <AvatarFallback className="bg-primary/10 text-primary text-xs">
            {lead.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm truncate">{lead.name}</p>
          <p className="text-xs text-muted-foreground flex items-center gap-1 truncate">
            <Mail className="size-3" />
            {lead.email}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1.5 text-xs text-muted-foreground">
        {lead.company && (
          <div className="flex items-center gap-1 truncate">
            <Building className="size-3 shrink-0" />
            <span className="truncate">{lead.company}</span>
          </div>
        )}
        {lead.assignedTo && (
          <div className="flex items-center gap-1 truncate">
            <User className="size-3 shrink-0" />
            <span className="truncate">{lead.assignedTo.name}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(lead.createdAt), { addSuffix: true })}
        </span>
        {lead.notes && lead.notes.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageSquare className="size-3" />
            {lead.notes.length}
          </div>
        )}
      </div>
    </div>
  )
}
