import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { id } = params
    const body = await request.json()
    const { is_read } = body

    // Mark notification as read
    await query(`UPDATE notifications SET is_read = ? WHERE id = ? AND user_id = ?`, [is_read, id, user.id])

    return NextResponse.json({ message: "Notification updated successfully" })
  } catch (error) {
    console.error("[v0] Update notification error:", error)
    return NextResponse.json({ error: "Failed to update notification" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { id } = params

    await query(`DELETE FROM notifications WHERE id = ? AND user_id = ?`, [id, user.id])

    return NextResponse.json({ message: "Notification deleted successfully" })
  } catch (error) {
    console.error("[v0] Delete notification error:", error)
    return NextResponse.json({ error: "Failed to delete notification" }, { status: 500 })
  }
}
