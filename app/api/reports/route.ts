import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    // Get summary statistics
    const [totalAssets] = await query<any[]>("SELECT COUNT(*) as count FROM assets")
    const [totalValue] = await query<any[]>("SELECT SUM(purchase_cost) as total FROM assets")
    const [maintenanceStats] = await query<any[]>(
      `SELECT COUNT(*) as count, SUM(cost) as cost 
       FROM maintenance_history 
       WHERE YEAR(performed_date) = YEAR(CURDATE())`,
    )
    const [utilizationData] = await query<any[]>(
      `SELECT 
        (SELECT COUNT(*) FROM assets WHERE status = 'in_use') as in_use,
        (SELECT COUNT(*) FROM assets) as total`,
    )

    const utilizationRate =
      utilizationData.total > 0 ? Math.round((utilizationData.in_use / utilizationData.total) * 100) : 0

    // Assets by department
    const assetsByDepartment = await query<any[]>(
      `SELECT d.name, COUNT(a.id) as count, SUM(a.purchase_cost) as total_value
       FROM departments d
       LEFT JOIN assets a ON d.id = a.department_id
       GROUP BY d.id, d.name
       ORDER BY count DESC`,
    )

    // Assets by category
    const assetsByCategory = await query<any[]>(
      `SELECT ac.name, COUNT(a.id) as count
       FROM asset_categories ac
       LEFT JOIN assets a ON ac.id = a.category_id
       GROUP BY ac.id, ac.name
       ORDER BY count DESC`,
    )

    // Assets by status
    const assetsByStatus = await query<any[]>(
      `SELECT status, COUNT(*) as count
       FROM assets
       GROUP BY status
       ORDER BY count DESC`,
    )

    // Assets by condition
    const assetsByCondition = await query<any[]>(
      `SELECT condition_rating, COUNT(*) as count
       FROM assets
       GROUP BY condition_rating
       ORDER BY FIELD(condition_rating, 'excellent', 'good', 'fair', 'poor')`,
    )

    // Maintenance trend (last 6 months)
    const maintenanceTrend = await query<any[]>(
      `SELECT 
        DATE_FORMAT(performed_date, '%b %Y') as month,
        DATE_FORMAT(performed_date, '%Y-%m') as sort_month,
        COUNT(*) as count,
        COALESCE(SUM(cost), 0) as cost
       FROM maintenance_history
       WHERE performed_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
       GROUP BY DATE_FORMAT(performed_date, '%Y-%m'), DATE_FORMAT(performed_date, '%b %Y')
       ORDER BY sort_month ASC`,
    )

    return NextResponse.json({
      summary: {
        totalAssets: totalAssets.count,
        totalValue: totalValue.total || 0,
        maintenanceCount: maintenanceStats.count || 0,
        maintenanceCost: maintenanceStats.cost || 0,
        utilizationRate,
      },
      assetsByDepartment,
      assetsByCategory,
      assetsByStatus,
      assetsByCondition,
      maintenanceTrend,
    })
  } catch (error) {
    console.error("[v0] Get reports error:", error)
    return NextResponse.json({ error: "An error occurred while fetching report data" }, { status: 500 })
  }
}
