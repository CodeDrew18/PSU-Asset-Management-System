"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Package, Wrench, Users, Building2, FileText, Settings } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export function DashboardNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "department_head", "custodian", "viewer"],
    },
    {
      name: "Assets",
      href: "/dashboard/assets",
      icon: Package,
      roles: ["admin", "department_head", "custodian", "viewer"],
    },
    {
      name: "Maintenance",
      href: "/dashboard/maintenance",
      icon: Wrench,
      roles: ["admin", "department_head", "custodian"],
    },
    { name: "Departments", href: "/dashboard/departments", icon: Building2, roles: ["admin", "department_head"] },
    { name: "Users", href: "/dashboard/users", icon: Users, roles: ["admin"] },
    { name: "Reports", href: "/dashboard/reports", icon: FileText, roles: ["admin", "department_head"] },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      roles: ["admin", "department_head", "custodian", "viewer"],
    },
  ]

  const filteredNavigation = navigation.filter((item) => user && item.roles.includes(user.role))

  return (
    <nav className="space-y-1">
      {filteredNavigation.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </Link>
        )
      })}
    </nav>
  )
}
