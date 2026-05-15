"use client"

import { useState } from "react"
import { formatDistanceToNow, format } from "date-fns"
import {
  Mail,
  Phone,
  Building,
  Calendar,
  User,
  Trash2,
  Send,
  MessageSquare,
} from "lucide-react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Lead, User as UserType, LeadNote, LeadStatus } from "@/lib/types"

interface LeadDetailModalProps {
  lead:
    | (Lead & {
        assignedTo: Pick<UserType, "id" | "name" | "email"> | null
        notes: (LeadNote & { user: Pick<UserType, "id" | "name"> })[]
      })
    | null
  users: Pick<UserType, "id" | "name" | "email" | "role">[]
  isOpen: boolean
  onClose: () => void
  onUpdate: (lead: NonNullable<LeadDetailModalProps["lead"]>) => void
  onDelete: (leadId: string) => void
}

const statusColors: Record<LeadStatus, string> = {
  NEW: "bg-blue-500/10 text-blue-500",
  CONTACTED: "bg-yellow-500/10 text-yellow-500",
  QUALIFIED: "bg-purple-500/10 text-purple-500",
  WON: "bg-green-500/10 text-green-500",
  LOST: "bg-red-500/10 text-red-500",
}

export function LeadDetailModal({
  lead,
  users,
  isOpen,
  onClose,
  onUpdate,
  onDelete,
}: LeadDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [newNote, setNewNote] = useState("")
  const [isAddingNote, setIsAddingNote] = useState(false)
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    status: "NEW" as LeadStatus,
    assignedToId: "",
  })

  if (!lead) return null

  const handleEdit = () => {
    setEditData({
      name: lead.name,
      email: lead.email,
      phone: lead.phone || "",
      company: lead.company || "",
      message: lead.message || "",
      status: lead.status,
      assignedToId: lead.assignedToId || "",
    })
    setIsEditing(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch(`/api/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Lead updated successfully")
        onUpdate({
          ...lead,
          ...editData,
          assignedTo:
            users.find((u) => u.id === editData.assignedToId) || null,
        })
        setIsEditing(false)
      } else {
        toast.error(data.error || "Failed to update lead")
      }
    } catch {
      toast.error("An error occurred")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/leads/${lead.id}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Lead deleted successfully")
        onDelete(lead.id)
      } else {
        toast.error(data.error || "Failed to delete lead")
      }
    } catch {
      toast.error("An error occurred")
    }
  }

  const handleAddNote = async () => {
    if (!newNote.trim()) return

    setIsAddingNote(true)
    try {
      const response = await fetch("/api/leads/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: lead.id,
          note: newNote,
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Note added")
        onUpdate({
          ...lead,
          notes: [data.data.note, ...lead.notes],
        })
        setNewNote("")
      } else {
        toast.error(data.error || "Failed to add note")
      }
    } catch {
      toast.error("An error occurred")
    } finally {
      setIsAddingNote(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {lead.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle className="text-xl">{lead.name}</DialogTitle>
                <DialogDescription className="flex items-center gap-2">
                  <Badge className={statusColors[lead.status]}>{lead.status}</Badge>
                  {lead.source && (
                    <span className="text-xs">via {lead.source}</span>
                  )}
                </DialogDescription>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="details" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="notes">
              Notes ({lead.notes?.length || 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="flex-1 overflow-auto">
            <ScrollArea className="h-[400px] pr-4">
              {isEditing ? (
                <div className="space-y-4 py-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        value={editData.email}
                        onChange={(e) =>
                          setEditData({ ...editData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                        value={editData.phone}
                        onChange={(e) =>
                          setEditData({ ...editData, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Company</Label>
                      <Input
                        value={editData.company}
                        onChange={(e) =>
                          setEditData({ ...editData, company: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select
                        value={editData.status}
                        onValueChange={(value) =>
                          setEditData({ ...editData, status: value as LeadStatus })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NEW">New</SelectItem>
                          <SelectItem value="CONTACTED">Contacted</SelectItem>
                          <SelectItem value="QUALIFIED">Qualified</SelectItem>
                          <SelectItem value="WON">Won</SelectItem>
                          <SelectItem value="LOST">Lost</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Assigned To</Label>
                      <Select
                        value={editData.assignedToId}
                        onValueChange={(value) =>
                          setEditData({ ...editData, assignedToId: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Unassigned" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Notes</Label>
                    <Textarea
                      value={editData.message}
                      onChange={(e) =>
                        setEditData({ ...editData, message: e.target.value })
                      }
                      rows={3}
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                      {isSaving ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 py-4">
                  {/* Contact Info */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground">
                      Contact Information
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Mail className="size-4 text-muted-foreground" />
                        <a
                          href={`mailto:${lead.email}`}
                          className="text-sm hover:text-primary"
                        >
                          {lead.email}
                        </a>
                      </div>
                      {lead.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="size-4 text-muted-foreground" />
                          <a
                            href={`tel:${lead.phone}`}
                            className="text-sm hover:text-primary"
                          >
                            {lead.phone}
                          </a>
                        </div>
                      )}
                      {lead.company && (
                        <div className="flex items-center gap-2">
                          <Building className="size-4 text-muted-foreground" />
                          <span className="text-sm">{lead.company}</span>
                        </div>
                      )}
                      {lead.assignedTo && (
                        <div className="flex items-center gap-2">
                          <User className="size-4 text-muted-foreground" />
                          <span className="text-sm">{lead.assignedTo.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <Separator />

                  {/* Message */}
                  {lead.message && (
                    <>
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm text-muted-foreground">
                          Message
                        </h4>
                        <p className="text-sm">{lead.message}</p>
                      </div>
                      <Separator />
                    </>
                  )}

                  {/* Timeline */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-muted-foreground">
                      Timeline
                    </h4>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="size-4 text-muted-foreground" />
                      <span>
                        Created{" "}
                        {format(new Date(lead.createdAt), "MMM d, yyyy 'at' h:mm a")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="size-4" />
                      <span>
                        Last updated{" "}
                        {formatDistanceToNow(new Date(lead.updatedAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleEdit}>Edit Lead</Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="icon">
                          <Trash2 className="size-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Lead</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this lead? This action
                            cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDelete}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="notes" className="flex-1 overflow-hidden flex flex-col">
            {/* Add Note */}
            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Add a note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleAddNote()
                  }
                }}
              />
              <Button onClick={handleAddNote} disabled={isAddingNote || !newNote.trim()}>
                <Send className="size-4" />
              </Button>
            </div>

            {/* Notes List */}
            <ScrollArea className="flex-1">
              {!lead.notes || lead.notes.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="size-8 mx-auto mb-2 opacity-50" />
                  <p>No notes yet</p>
                </div>
              ) : (
                <div className="space-y-4 pr-4">
                  {lead.notes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="size-7">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {note.user?.name
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("") || "?"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-medium text-sm">
                              {note.user?.name || "Unknown"}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(new Date(note.createdAt), {
                                addSuffix: true,
                              })}
                            </span>
                          </div>
                          <p className="text-sm mt-1">{note.note}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
