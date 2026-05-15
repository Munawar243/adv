"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Mail, Building } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import type { Lead, User } from "@/lib/types"

interface RecentLeadsProps {
  leads: (Lead & { assignedTo: Pick<User, "id" | "name" | "email"> | null })[]
}

const statusColors = {
  NEW: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20",
  CONTACTED: "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20",
  QUALIFIED: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20",
  WON: "bg-green-500/10 text-green-500 hover:bg-green-500/20",
  LOST: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
}

export function RecentLeads({ leads }: RecentLeadsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Leads</CardTitle>
          <CardDescription>Latest leads added to the pipeline</CardDescription>
        </div>
        <Link href="/admin/leads">
          <Button variant="outline" size="sm">
            View All
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {leads.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No leads yet. Start by adding your first lead!
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead, index) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/admin/leads?id=${lead.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                    <Avatar className="size-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {lead.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{lead.name}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1 truncate">
                          <Mail className="size-3" />
                          {lead.email}
                        </span>
                        {lead.company && (
                          <span className="flex items-center gap-1 truncate">
                            <Building className="size-3" />
                            {lead.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge className={statusColors[lead.status]}>{lead.status}</Badge>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
