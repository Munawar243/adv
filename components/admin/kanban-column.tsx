"use client"

import { useDroppable } from "@dnd-kit/core"
import { cn } from "@/lib/utils"
import type { LeadStatus } from "@/lib/types"

interface KanbanColumnProps {
  id: LeadStatus
  title: string
  color: string
  count: number
  children: React.ReactNode
}

export function KanbanColumn({
  id,
  title,
  color,
  count,
  children,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex-shrink-0 w-72 flex flex-col rounded-xl bg-secondary/50 border border-border transition-colors",
        isOver && "border-primary bg-primary/5"
      )}
    >
      {/* Column Header */}
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <div className={cn("size-3 rounded-full", color)} />
        <h3 className="font-semibold text-sm flex-1">{title}</h3>
        <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
          {count}
        </span>
      </div>

      {/* Column Content */}
      <div className="flex-1 p-2 space-y-2 min-h-[200px] max-h-[calc(100vh-300px)] overflow-y-auto">
        {children}
      </div>
    </div>
  )
}
