import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"
import { notifyUser } from "@/lib/notifications"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const assetId = searchParams.get("assetId")

    let sql = `
      SELECT ms.id as id, ms.asset_id, ms.maintenance_type, ms.scheduled_date, ms.completed_date, ms.assigned_to, ms.priority, ms.status, ms.description, ms.cost, ms.notes, ms.created_by, ms.created_at,
             a.name as asset_name,
             a.asset_code,
             u.full_name as assigned_to_name,
             creator.full_name as created_by_name
      FROM maintenance_schedules ms
      LEFT JOIN assets a ON ms.asset_id = a.id
      LEFT JOIN users u ON ms.assigned_to = u.id
      LEFT JOIN users creator ON ms.created_by = creator.id
      WHERE 1=1
    `
    const params: any[] = []

    if (status) {
      sql += ` AND ms.status = ?`
      params.push(status)
    }

    if (assetId) {
      sql += ` AND ms.asset_id = ?`
      params.push(assetId)
    }

    // If the current user is a custodian, only return maintenance assigned to them (or unassigned tasks)
    if (user && user.role === "custodian") {
      console.log(`[v0] Applying custodian filter for user id=${user.id}`)
      sql += ` AND (ms.assigned_to = ? OR ms.assigned_to IS NULL)`
      params.push(user.id)
    }

    sql += ` ORDER BY ms.scheduled_date ASC`

    const schedules = await query<any[]>(sql, params)

    console.log('[v0] Raw schedules count:', (schedules || []).length)
    console.log('[v0] Raw schedules sample:', (schedules || []).slice(0, 3))

    const normalized = (schedules || []).map((s: any) => {
      const resolvedId = s.id ?? s.ID ?? s.schedule_id ?? s.maintenance_schedule_id ?? null
      if (!resolvedId) console.warn('[v0] Schedule missing id keys:', Object.keys(s), 'schedule:', s)
      return { ...s, id: resolvedId }
    })

    return NextResponse.json({ schedules: normalized })
  } catch (error) {
    console.error("[v0] Get maintenance schedules error:", error)
    return NextResponse.json({ error: "An error occurred while fetching maintenance schedules" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    // Only admins and department heads may create maintenance schedules
    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const data = await request.json()

    const result = await query<any>(
      `INSERT INTO maintenance_schedules (
        asset_id, maintenance_type, scheduled_date, assigned_to,
        priority, status, description, cost, notes, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.asset_id,
        data.maintenance_type,
        data.scheduled_date,
        data.assigned_to || null,
        data.priority,
        data.status || "scheduled",
        data.description,
        data.cost || null,
        data.notes || null,
        user.id,
      ],
    )

    await logActivity(
      user.id,
      "create_maintenance",
      "maintenance_schedule",
      result.insertId,
      `Created maintenance schedule for asset ID: ${data.asset_id}`,
    )

    // Update asset status to maintenance when schedule is created
    try {
      const asset = await queryOne<any>(`SELECT status FROM assets WHERE id = ?`, [data.asset_id])
      if (asset && asset.status !== "maintenance") {
        await query(`UPDATE assets SET status = 'maintenance' WHERE id = ?`, [data.asset_id])
        await logActivity(user.id, "update_asset_status", "asset", data.asset_id, `Set asset status to maintenance when maintenance schedule was created`)
      }
    } catch (statusError) {
      console.error("[v0] Failed to update asset status when creating maintenance:", statusError)
    }

    // Notify the assigned user about the new maintenance schedule (if assigned)
    if (data.assigned_to) {
      try {
        const asset = await queryOne<any>(`SELECT name, asset_code FROM assets WHERE id = ?`, [data.asset_id])
        const title = "New maintenance scheduled"
        const message = `Maintenance for ${asset?.name || 'an asset'} (${asset?.asset_code || 'N/A'}) is scheduled on ${data.scheduled_date}.`
        await notifyUser(data.assigned_to, title, message, "maintenance", "maintenance", result.insertId)
      } catch (notifyError) {
        console.error("[v0] Failed to notify user about new maintenance:", notifyError)
      }
    }

    return NextResponse.json({
      success: true,
      id: result.insertId,
    })
  } catch (error) {
    console.error("[v0] Create maintenance schedule error:", error)
    return NextResponse.json({ error: "An error occurred while creating maintenance schedule" }, { status: 500 })
  }
}
