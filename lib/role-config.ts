import type { UserRole } from "./types"

export interface NavItem {
  title: string
  href: string
  icon: string
  allowedRoles: UserRole[]
}

/**
 * Navigation items with role-based access control.
 * Each item specifies which roles can see and access it.
 */
export const NAV_ITEMS: NavItem[] = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: "LayoutDashboard",
    allowedRoles: ["ADMIN", "MANAGER", "SALES", "USER"],
  },
  {
    title: "Leads",
    href: "/admin/leads",
    icon: "Users",
    allowedRoles: ["ADMIN", "MANAGER", "SALES"],
  },
  {
    title: "Audits",
    href: "/admin/audits",
    icon: "ClipboardList",
    allowedRoles: ["ADMIN", "MANAGER"],
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: "FileText",
    allowedRoles: ["ADMIN"],
  },
  {
    title: "Analytics",
    href: "/admin/analytics",
    icon: "BarChart3",
    allowedRoles: ["ADMIN", "MANAGER"],
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: "Settings",
    allowedRoles: ["ADMIN", "MANAGER", "SALES", "USER"],
  },
]

/**
 * Map of protected admin routes to the roles that can access them.
 * Used by middleware to enforce page-level access control.
 */
export const PAGE_ACCESS: Record<string, UserRole[]> = {
  "/admin": ["ADMIN", "MANAGER", "SALES", "USER"],
  "/admin/leads": ["ADMIN", "MANAGER", "SALES"],
  "/admin/audits": ["ADMIN", "MANAGER"],
  "/admin/users": ["ADMIN"],
  "/admin/analytics": ["ADMIN", "MANAGER"],
  "/admin/settings": ["ADMIN", "MANAGER", "SALES", "USER"],
}

/**
 * Returns navigation items visible to a given role.
 */
export function getNavItemsForRole(role: UserRole): NavItem[] {
  return NAV_ITEMS.filter((item) => item.allowedRoles.includes(role))
}

/**
 * Checks whether a role is allowed to access a given pathname.
 */
export function canAccessPage(role: UserRole, pathname: string): boolean {
  // Exact match first
  if (PAGE_ACCESS[pathname]) {
    return PAGE_ACCESS[pathname].includes(role)
  }

  // For sub-routes, check the parent (e.g. /admin/leads/123 -> /admin/leads)
  const segments = pathname.split("/").filter(Boolean)
  if (segments.length >= 2) {
    const parentPath = `/${segments[0]}/${segments[1]}`
    if (PAGE_ACCESS[parentPath]) {
      return PAGE_ACCESS[parentPath].includes(role)
    }
  }

  // Default: allow access to /admin base
  return true
}

/**
 * Human-readable role labels for the UI.
 */
export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: "Administrator",
  MANAGER: "Manager",
  SALES: "Sales Representative",
  USER: "Viewer",
}
