"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"
import type { ActivityLog, User } from "@/lib/types"

interface RecentActivityProps {
  activities: (ActivityLog & { user: Pick<User, "id" | "name" | "email"> | null })[]
}

const actionIcons: Record<string, string> = {
  USER_LOGIN: "bg-green-500",
  USER_LOGOUT: "bg-gray-500",
  USER_SIGNUP: "bg-blue-500",
  LEAD_CREATED: "bg-purple-500",
  LEAD_UPDATED: "bg-yellow-500",
  AUDIT_CREATED: "bg-orange-500",
  AUDIT_UPDATED: "bg-cyan-500",
}

const actionLabels: Record<string, string> = {
  USER_LOGIN: "logged in",
  USER_LOGOUT: "logged out",
  USER_SIGNUP: "registered",
  LEAD_CREATED: "created a new lead",
  LEAD_UPDATED: "updated a lead",
  AUDIT_CREATED: "created an audit request",
  AUDIT_UPDATED: "updated an audit",
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions in the system</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No activity recorded yet.
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <div className="relative">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-secondary text-xs">
                      {activity.user?.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("") || "S"}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-1 -right-1 size-3 rounded-full border-2 border-card ${
                      actionIcons[activity.action] || "bg-gray-500"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">
                      {activity.user?.name || "System"}
                    </span>{" "}
                    <span className="text-muted-foreground">
                      {actionLabels[activity.action] || activity.action.toLowerCase().replace(/_/g, " ")}
                    </span>
                  </p>
                  {activity.details && (
                    <p className="text-xs text-muted-foreground truncate">
                      {activity.details}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatDistanceToNow(new Date(activity.createdAt), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
