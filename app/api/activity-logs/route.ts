import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const logs = await query<any[]>(
      `SELECT al.*, u.full_name as user_name, u.email as user_email
       FROM activity_logs al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset],
    )

    const [totalCount] = await query<any[]>(`SELECT COUNT(*) as count FROM activity_logs`)

    return NextResponse.json({
      logs,
      total: totalCount.count,
      limit,
      offset,
    })
  } catch (error) {
    console.error("[v0] Get activity logs error:", error)
    return NextResponse.json({ error: "Failed to fetch activity logs" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await request.json()
    const { action, entity_type, entity_id, description } = body

    await query(
      `INSERT INTO activity_logs (user_id, action, entity_type, entity_id, description) 
       VALUES (?, ?, ?, ?, ?)`,
      [user.id, action, entity_type, entity_id, description],
    )

    return NextResponse.json({ message: "Activity logged successfully" })
  } catch (error) {
    console.error("[v0] Log activity error:", error)
    return NextResponse.json({ error: "Failed to log activity" }, { status: 500 })
  }
}
