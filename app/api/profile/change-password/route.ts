import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const body = await request.json()
    const { current_password, new_password } = body

    // Get current password hash
    const [userData] = await query<any[]>(`SELECT password FROM users WHERE id = ?`, [user.id])

    // Verify current password
    const isValid = await bcrypt.compare(current_password, userData.password)
    if (!isValid) {
      return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 })
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(new_password, 10)

    // Update password
    await query(`UPDATE users SET password = ? WHERE id = ?`, [hashedPassword, user.id])

    return NextResponse.json({ message: "Password changed successfully" })
  } catch (error) {
    console.error("[v0] Change password error:", error)
    return NextResponse.json({ error: "Failed to change password" }, { status: 500 })
  }
}
