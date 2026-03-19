import { query } from "./db"

export async function notifyAll(title: string, message: string, type = "maintenance", related_entity_type: string | null = null, related_entity_id: number | null = null) {
  try {
    // Insert one notification row per active user
    await query(
      `INSERT INTO notifications (user_id, title, message, type, related_entity_type, related_entity_id)
       SELECT id, ?, ?, ?, ?, ? FROM users WHERE status = 'active'`,
      [title, message, type, related_entity_type, related_entity_id],
    )
  } catch (error) {
    console.error("[v0] notifyAll error:", error)
  }
}

export async function notifyUser(userId: number, title: string, message: string, type = "maintenance", related_entity_type: string | null = null, related_entity_id: number | null = null) {
  try {
    await query(
      `INSERT INTO notifications (user_id, title, message, type, related_entity_type, related_entity_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, title, message, type, related_entity_type, related_entity_id],
    )
  } catch (error) {
    console.error("[v0] notifyUser error:", error)
  }
}
