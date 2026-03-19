import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Get total assets
    const [totalAssets] = await query<any[]>("SELECT COUNT(*) as count FROM assets")

    // Get assets by status
    const assetsByStatus = await query<any[]>("SELECT status, COUNT(*) as count FROM assets GROUP BY status")

    // Get maintenance due soon (next 30 days)
    const [maintenanceDue] = await query<any[]>(
      `SELECT COUNT(*) as count FROM maintenance_schedules 
       WHERE status = 'scheduled' 
       AND scheduled_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 30 DAY)`,
    )

    // Get total value of assets
    const [totalValue] = await query<any[]>("SELECT SUM(purchase_cost) as total FROM assets")

    // Get recent maintenance activities
    const recentMaintenance = await query<any[]>(
      `SELECT mh.*, a.name as asset_name, a.asset_code, u.full_name as performed_by_name
       FROM maintenance_history mh
       JOIN assets a ON mh.asset_id = a.id
       LEFT JOIN users u ON mh.performed_by = u.id
       ORDER BY mh.performed_date DESC
       LIMIT 5`,
    )

    // Get upcoming maintenance
    const upcomingMaintenance = await query<any[]>(
      `SELECT ms.*, a.name as asset_name, a.asset_code, u.full_name as assigned_to_name
       FROM maintenance_schedules ms
       JOIN assets a ON ms.asset_id = a.id
       LEFT JOIN users u ON ms.assigned_to = u.id
       WHERE ms.status = 'scheduled'
       ORDER BY ms.scheduled_date ASC
       LIMIT 5`,
    )

    // Get assets by category
    const assetsByCategory = await query<any[]>(
      `SELECT ac.name, COUNT(a.id) as count, SUM(a.purchase_cost) as total_value
       FROM asset_categories ac
       LEFT JOIN assets a ON ac.id = a.category_id
       GROUP BY ac.id, ac.name
       ORDER BY count DESC`,
    )

    // Get assets by department
    const assetsByDepartment = await query<any[]>(
      `SELECT d.name, COUNT(a.id) as count, SUM(a.purchase_cost) as total_value
       FROM departments d
       LEFT JOIN assets a ON d.id = a.department_id
       GROUP BY d.id, d.name
       ORDER BY count DESC`,
    )

    return NextResponse.json({
      stats: {
        totalAssets: totalAssets.count,
        assetsByStatus: assetsByStatus.reduce((acc: any, item: any) => {
          acc[item.status] = item.count
          return acc
        }, {}),
        maintenanceDue: maintenanceDue.count,
        totalValue: totalValue.total || 0,
      },
      recentMaintenance,
      upcomingMaintenance,
      assetsByCategory,
      assetsByDepartment,
    })
  } catch (error) {
    console.error("[v0] Dashboard stats error:", error)
    return NextResponse.json({ error: "An error occurred while fetching dashboard stats" }, { status: 500 })
  }
}
