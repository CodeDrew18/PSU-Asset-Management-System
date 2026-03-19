import { NextResponse } from "next/server"
import { getCurrentUser, clearAuthCookie, logActivity } from "@/lib/auth"

export async function POST() {
  try {
    const user = await getCurrentUser()

    if (user) {
      await logActivity(user.id, "logout", "user", user.id, "User logged out")
    }

    await clearAuthCookie()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Logout error:", error)
    return NextResponse.json({ error: "An error occurred during logout" }, { status: 500 })
  }
}
