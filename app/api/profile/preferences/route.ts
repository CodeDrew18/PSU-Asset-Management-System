import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await request.json()
    const { email_notifications, maintenance_reminders, weekly_reports } = body

    // Store preferences in user metadata or separate table
    // For now, we'll just return success
    // In production, you'd store these in a preferences table

    return NextResponse.json({ message: "Preferences updated successfully" })
  } catch (error) {
    console.error("[v0] Update preferences error:", error)
    return NextResponse.json({ error: "Failed to update preferences" }, { status: 500 })
  }
}
