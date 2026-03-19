import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function POST() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    await query(`UPDATE notifications SET is_read = TRUE WHERE user_id = ? AND is_read = FALSE`, [user.id])

    return NextResponse.json({ message: "All notifications marked as read" })
  } catch (error) {
    console.error("[v0] Mark all read error:", error)
    return NextResponse.json({ error: "Failed to mark notifications as read" }, { status: 500 })
  }
}
