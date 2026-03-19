import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    // Get notifications for the current user
    const notifications = await query<any[]>(
      `SELECT n.*, 
        CASE 
          WHEN n.related_entity_type = 'asset' THEN a.name
          WHEN n.related_entity_type = 'maintenance' THEN CONCAT('Maintenance for ', a2.name)
          ELSE NULL
        END as entity_name
       FROM notifications n
       LEFT JOIN assets a ON n.related_entity_type = 'asset' AND n.related_entity_id = a.id
       LEFT JOIN maintenance_schedules ms ON n.related_entity_type = 'maintenance' AND n.related_entity_id = ms.id
       LEFT JOIN assets a2 ON ms.asset_id = a2.id
       WHERE n.user_id = ?
       ORDER BY n.created_at DESC
       LIMIT 50`,
      [user.id],
    )

    // Get unread count
    const [unreadCount] = await query<any[]>(
      `SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE`,
      [user.id],
    )

    return NextResponse.json({
      notifications,
      unreadCount: unreadCount.count || 0,
    })
  } catch (error) {
    console.error("[v0] Fetch notifications error:", error)
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await request.json()
    const { user_id, title, message, type, related_entity_type, related_entity_id } = body

    // Only admins can create notifications for other users
    if (user.role !== "admin" && user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await query(
      `INSERT INTO notifications (user_id, title, message, type, related_entity_type, related_entity_id) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, title, message, type || "info", related_entity_type, related_entity_id],
    )

    return NextResponse.json({ message: "Notification created successfully" })
  } catch (error) {
    console.error("[v0] Create notification error:", error)
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 })
  }
}
