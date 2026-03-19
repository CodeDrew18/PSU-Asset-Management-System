import { query, queryOne } from "./db"
import { logActivity } from "./auth"
import { notifyUser } from "./notifications"

export async function completeMaintenanceById(scheduleId: number, user: any) {
  if (!scheduleId || Number.isNaN(scheduleId)) throw new Error("Invalid schedule id")

  // Fetch schedule and associated asset
  const schedule = await queryOne<any>(
    `SELECT ms.*, a.name as asset_name, a.asset_code, a.status as asset_status FROM maintenance_schedules ms LEFT JOIN assets a ON ms.asset_id = a.id WHERE ms.id = ?`,
    [scheduleId],
  )

  if (!schedule) throw new Error("Maintenance schedule not found")

  // Only allow completion on the scheduled date (local date comparison)
  const sched = new Date(schedule.scheduled_date)
  const scheduledLocalYMD = `${sched.getFullYear()}-${sched.getMonth() + 1}-${sched.getDate()}`
  const now = new Date()
  const todayLocalYMD = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`

  if (scheduledLocalYMD !== todayLocalYMD) {
    throw new Error(`Can only mark maintenance as done on its scheduled date (scheduled: ${scheduledLocalYMD}, today: ${todayLocalYMD})`)
  }

  if (schedule.status === "completed") {
    throw new Error("Maintenance already completed")
  }

  // Update schedule and capture completed_date
  await query(`UPDATE maintenance_schedules SET status = 'completed', completed_date = NOW() WHERE id = ?`, [scheduleId])
  const completedRow = await queryOne<any>(`SELECT completed_date FROM maintenance_schedules WHERE id = ?`, [scheduleId])
  const completedDate = completedRow?.completed_date || null

  // Insert into maintenance history and capture insert id
  const insertResult: any = await query(
    `INSERT INTO maintenance_history (asset_id, maintenance_schedule_id, maintenance_type, performed_date, performed_by, description, cost)
       VALUES (?, ?, ?, NOW(), ?, ?, ?)`,
    [schedule.asset_id, scheduleId, schedule.maintenance_type, user.id, schedule.description || null, schedule.cost || null],
  )
  const historyId = insertResult?.insertId || null

  // Log activity
  await logActivity(user.id, "complete_maintenance", "maintenance_schedule", scheduleId, `Completed maintenance for asset: ${schedule.asset_name}`)

  // If asset status was maintenance, set to available
  if (schedule.asset_id && schedule.asset_status === "maintenance") {
    try {
      await query(`UPDATE assets SET status = 'available' WHERE id = ?`, [schedule.asset_id])
      await logActivity(user.id, "update_asset_status", "asset", schedule.asset_id, `Set asset status to available after maintenance completion`)
    } catch (err) {
      console.warn('[v0] Failed to update asset status after maintenance in helper:', err)
    }
  }

  // Notify the user who completed the maintenance
  const title = "Maintenance completed"
  const message = `Maintenance for ${schedule.asset_name} (${schedule.asset_code}) scheduled on ${schedule.scheduled_date} has been completed.`
  await notifyUser(user.id, title, message, "maintenance", "maintenance", scheduleId)

  return { success: true, scheduleId, historyId, completedDate }
}
