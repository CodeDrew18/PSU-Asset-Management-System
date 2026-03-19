import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type") || "assets"

    let csvData = ""
    let filename = ""

    if (type === "assets") {
      const assets = await query<any[]>(
        `SELECT a.asset_code, a.name, ac.name as category, d.name as department, 
         a.location, a.status, a.condition_rating, a.purchase_cost, a.purchase_date
         FROM assets a
         JOIN asset_categories ac ON a.category_id = ac.id
         JOIN departments d ON a.department_id = d.id
         ORDER BY a.asset_code`,
      )

      csvData = "Asset Code,Name,Category,Department,Location,Status,Condition,Purchase Cost,Purchase Date\n"
      assets.forEach((asset) => {
        csvData += `"${asset.asset_code}","${asset.name}","${asset.category}","${asset.department}","${asset.location}","${asset.status}","${asset.condition_rating}","${asset.purchase_cost}","${asset.purchase_date}"\n`
      })
      filename = "assets_export.csv"
    } else if (type === "maintenance") {
      const maintenance = await query<any[]>(
        `SELECT mh.*, a.name as asset_name, a.asset_code, u.full_name as performed_by_name
         FROM maintenance_history mh
         JOIN assets a ON mh.asset_id = a.id
         LEFT JOIN users u ON mh.performed_by = u.id
         ORDER BY mh.performed_date DESC`,
      )

      csvData = "Asset Code,Asset Name,Maintenance Type,Performed Date,Performed By,Description,Cost,Downtime Hours\n"
      maintenance.forEach((m) => {
        csvData += `"${m.asset_code}","${m.asset_name}","${m.maintenance_type}","${m.performed_date}","${m.performed_by_name || "N/A"}","${m.description}","${m.cost || 0}","${m.downtime_hours || 0}"\n`
      })
      filename = "maintenance_export.csv"
    }

    return new NextResponse(csvData, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    })
  } catch (error) {
    console.error("[v0] Export error:", error)
    return NextResponse.json({ error: "Failed to export data" }, { status: 500 })
  }
}
