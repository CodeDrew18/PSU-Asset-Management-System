import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { id } = await params

    const maintenance = await queryOne<any>(
      `SELECT ms.*, 
              a.name as asset_name,
              u.full_name as assigned_to_name
       FROM maintenance_schedules ms
       LEFT JOIN assets a ON ms.asset_id = a.id
       LEFT JOIN users u ON ms.assigned_to = u.id
       WHERE ms.id = ?`,
      [id],
    )

    if (!maintenance) {
      return NextResponse.json({ error: "Maintenance not found" }, { status: 404 })
    }

    return NextResponse.json({ maintenance })
  } catch (error) {
    console.error("[v0] Get maintenance error:", error)
    return NextResponse.json({ error: "An error occurred while fetching maintenance" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head" && user.role !== "custodian")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params
    const data = await request.json()

    // Get current maintenance schedule to check status changes
    const currentSchedule = await queryOne<any>(`SELECT asset_id, status FROM maintenance_schedules WHERE id = ?`, [id])

    await query(
      `UPDATE maintenance_schedules SET
        asset_id = ?, maintenance_type = ?, description = ?, 
        scheduled_date = ?, assigned_to = ?, priority = ?, 
        status = ?, notes = ?
       WHERE id = ?`,
      [
        data.asset_id,
        data.maintenance_type,
        data.description,
        data.scheduled_date,
        data.assigned_to || null,
        data.priority,
        data.status,
        data.notes || null,
        id,
      ],
    )

    // Update asset status based on maintenance schedule status
    if (currentSchedule && data.status) {
      try {
        const assetId = data.asset_id || currentSchedule.asset_id
        if (data.status === "in_progress" || data.status === "scheduled") {
          // Set asset to maintenance when maintenance is scheduled or in progress
          await query(`UPDATE assets SET status = 'maintenance' WHERE id = ?`, [assetId])
          await logActivity(user.id, "update_asset_status", "asset", assetId, `Set asset status to maintenance when maintenance schedule status changed to ${data.status}`)
        } else if (data.status === "cancelled") {
          // Check if there are other active maintenance schedules for this asset
          const activeMaintenance = await queryOne<any>(
            `SELECT COUNT(*) as count FROM maintenance_schedules 
             WHERE asset_id = ? AND status IN ('scheduled', 'in_progress') AND id != ?`,
            [assetId, id]
          )
          // Only set to available if no other active maintenance schedules exist
          if (activeMaintenance && activeMaintenance.count === 0) {
            await query(`UPDATE assets SET status = 'available' WHERE id = ?`, [assetId])
            await logActivity(user.id, "update_asset_status", "asset", assetId, `Set asset status to available when maintenance schedule was cancelled`)
          }
        }
      } catch (statusError) {
        console.error("[v0] Failed to update asset status when updating maintenance:", statusError)
      }
    }

    await logActivity(
      user.id,
      "update_maintenance",
      "maintenance_schedule",
      Number.parseInt(id),
      `Updated maintenance schedule`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update maintenance error:", error)
    return NextResponse.json({ error: "An error occurred while updating maintenance" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    await query("DELETE FROM maintenance_schedules WHERE id = ?", [id])

    await logActivity(
      user.id,
      "delete_maintenance",
      "maintenance_schedule",
      Number.parseInt(id),
      `Deleted maintenance schedule`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete maintenance error:", error)
    return NextResponse.json({ error: "An error occurred while deleting maintenance" }, { status: 500 })
  }
}
