"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Wrench, TrendingUp, DollarSign } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()

    const handler = () => {
      console.log('[v0] Received maintenance:updated event, refreshing dashboard stats')
      fetchDashboardStats()
    }

    window.addEventListener('maintenance:updated', handler as EventListener)
    return () => window.removeEventListener('maintenance:updated', handler as EventListener)
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/dashboard/stats")
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("[v0] Failed to fetch dashboard stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of asset management and equipment status</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats?.totalAssets || 0}</div>
            <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Use</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats?.assetsByStatus?.in_use || 0}</div>
            <p className="text-xs text-muted-foreground">{stats?.stats?.assetsByStatus?.available || 0} available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance Due</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.stats?.maintenanceDue || 0}</div>
            <p className="text-xs text-muted-foreground">Next 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <span className="text-muted-foreground text-sm">₱</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱{(stats?.stats?.totalValue || 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Asset portfolio value</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Maintenance</CardTitle>
            <CardDescription>Latest maintenance activities performed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.recentMaintenance?.slice(0, 5).map((maintenance: any) => (
                <div key={maintenance.id} className="flex items-start justify-between border-b pb-3 last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{maintenance.asset_name}</p>
                    <p className="text-xs text-muted-foreground">{maintenance.description}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {maintenance.maintenance_type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(maintenance.performed_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">₱{maintenance.cost?.toLocaleString() || 0}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Maintenance</CardTitle>
            <CardDescription>Scheduled maintenance tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.upcomingMaintenance?.slice(0, 5).map((maintenance: any) => (
                <div key={maintenance.id} className="flex items-start justify-between border-b pb-3 last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{maintenance.asset_name}</p>
                    <p className="text-xs text-muted-foreground">{maintenance.description}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {maintenance.priority}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(maintenance.scheduled_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Badge variant="outline">{maintenance.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Assets by Category</CardTitle>
            <CardDescription>Distribution of assets across categories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats?.assetsByCategory?.slice(0, 6).map((category: any) => (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{category.name}</span>
                  <span className="text-muted-foreground">{category.count} assets</span>
                </div>
                <Progress value={(category.count / stats.stats.totalAssets) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assets by Department</CardTitle>
            <CardDescription>Distribution of assets across departments</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats?.assetsByDepartment?.slice(0, 6).map((department: any) => (
              <div key={department.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{department.name}</span>
                  <span className="text-muted-foreground">{department.count} assets</span>
                </div>
                <Progress value={(department.count / stats.stats.totalAssets) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
