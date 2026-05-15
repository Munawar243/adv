"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import useSWR from "swr"
import {
  ClipboardCheck,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  Building2,
  Mail,
  Phone,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { Audit, AuditStatus, Priority } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const statusConfig: Record<AuditStatus, { label: string; icon: typeof CheckCircle2; color: string }> = {
  PENDING: { label: "Pending", icon: Clock, color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
  SCHEDULED: { label: "Scheduled", icon: Calendar, color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  IN_PROGRESS: { label: "In Progress", icon: ArrowUpRight, color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
  COMPLETED: { label: "Completed", icon: CheckCircle2, color: "bg-green-500/10 text-green-500 border-green-500/20" },
  CANCELLED: { label: "Cancelled", icon: XCircle, color: "bg-red-500/10 text-red-500 border-red-500/20" },
}

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  LOW: { label: "Low", color: "bg-muted text-muted-foreground" },
  MEDIUM: { label: "Medium", color: "bg-blue-500/10 text-blue-500" },
  HIGH: { label: "High", color: "bg-orange-500/10 text-orange-500" },
  URGENT: { label: "Urgent", color: "bg-red-500/10 text-red-500" },
}

export default function AuditsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [selectedAudit, setSelectedAudit] = useState<Audit | null>(null)

  const { data, isLoading, mutate } = useSWR<{ success: boolean; data: Audit[] }>("/api/audits", fetcher)
  const audits = data?.data || []

  const filteredAudits = audits.filter((audit) => {
    const matchesSearch =
      audit.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.company?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || audit.status === statusFilter
    const matchesPriority = priorityFilter === "all" || audit.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    total: audits.length,
    pending: audits.filter((a) => a.status === "PENDING").length,
    inProgress: audits.filter((a) => a.status === "IN_PROGRESS").length,
    completed: audits.filter((a) => a.status === "COMPLETED").length,
  }

  const updateAuditStatus = async (auditId: string, status: AuditStatus) => {
    try {
      await fetch(`/api/audits/${auditId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      mutate()
    } catch (error) {
      console.error("Failed to update audit status:", error)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Audit Requests</h1>
        <p className="text-muted-foreground">
          Manage and track all incoming audit requests from potential clients.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Audits", value: stats.total, icon: ClipboardCheck, color: "text-primary" },
          { label: "Pending", value: stats.pending, icon: Clock, color: "text-yellow-500" },
          { label: "In Progress", value: stats.inProgress, icon: ArrowUpRight, color: "text-purple-500" },
          { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "text-green-500" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="glass-card">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={cn("rounded-xl bg-muted/50 p-3", stat.color)}>
                  <stat.icon className="size-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{isLoading ? "-" : stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="size-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search audits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                <SelectItem value="COMPLETED">Completed</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="LOW">Low</SelectItem>
                <SelectItem value="MEDIUM">Medium</SelectItem>
                <SelectItem value="HIGH">High</SelectItem>
                <SelectItem value="URGENT">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audits Table */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>All Audits</CardTitle>
          <CardDescription>
            {filteredAudits.length} audit{filteredAudits.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredAudits.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ClipboardCheck className="size-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-semibold">No audits found</h3>
              <p className="text-muted-foreground">
                {searchQuery || statusFilter !== "all" || priorityFilter !== "all"
                  ? "Try adjusting your filters"
                  : "Audit requests will appear here"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[50px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAudits.map((audit) => {
                    const status = statusConfig[audit.status]
                    const priority = priorityConfig[audit.priority]
                    const StatusIcon = status.icon
                    return (
                      <TableRow
                        key={audit.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => setSelectedAudit(audit)}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                              <User className="size-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">
                                {audit.firstName} {audit.lastName}
                              </p>
                              <p className="text-sm text-muted-foreground">{audit.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">{audit.company || "-"}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn("gap-1", status.color)}>
                            <StatusIcon className="size-3" />
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={priority.color}>
                            {priority.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">{audit.source || "Direct"}</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">
                            {new Date(audit.createdAt).toLocaleDateString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => setSelectedAudit(audit)}>
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                              {Object.entries(statusConfig).map(([key, config]) => (
                                <DropdownMenuItem
                                  key={key}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    updateAuditStatus(audit.id, key as AuditStatus)
                                  }}
                                >
                                  <config.icon className="mr-2 size-4" />
                                  {config.label}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Audit Detail Dialog */}
      <Dialog open={!!selectedAudit} onOpenChange={() => setSelectedAudit(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Audit Request Details</DialogTitle>
            <DialogDescription>
              Submitted on {selectedAudit && new Date(selectedAudit.createdAt).toLocaleDateString()}
            </DialogDescription>
          </DialogHeader>
          {selectedAudit && (
            <div className="grid gap-6">
              <div className="flex items-center gap-4">
                <div className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <User className="size-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedAudit.firstName} {selectedAudit.lastName}
                  </h3>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={statusConfig[selectedAudit.status].color}>
                      {statusConfig[selectedAudit.status].label}
                    </Badge>
                    <Badge variant="secondary" className={priorityConfig[selectedAudit.priority].color}>
                      {priorityConfig[selectedAudit.priority].label}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
                  <Mail className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedAudit.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
                  <Phone className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedAudit.phone || "Not provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
                  <Building2 className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Company</p>
                    <p className="font-medium">{selectedAudit.company || "Not provided"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-4">
                  <ArrowUpRight className="size-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Source</p>
                    <p className="font-medium">{selectedAudit.source || "Direct"}</p>
                  </div>
                </div>
              </div>

              {selectedAudit.message && (
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="mb-2 text-sm font-medium text-muted-foreground">Message</p>
                  <p className="whitespace-pre-wrap">{selectedAudit.message}</p>
                </div>
              )}

              <div className="flex gap-2">
                <Select
                  value={selectedAudit.status}
                  onValueChange={(value) => {
                    updateAuditStatus(selectedAudit.id, value as AuditStatus)
                    setSelectedAudit({ ...selectedAudit, status: value as AuditStatus })
                  }}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center gap-2">
                          <config.icon className="size-4" />
                          {config.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={() => setSelectedAudit(null)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
