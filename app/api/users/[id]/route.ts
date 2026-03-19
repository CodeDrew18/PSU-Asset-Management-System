import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    const targetUser = await queryOne<any>(
      `SELECT u.id, u.email, u.full_name, u.role, u.department, u.status, u.created_at,
              d.id as department_id, d.name as department_name
       FROM users u
       LEFT JOIN departments d ON u.department = d.name
       WHERE u.id = ?`,
      [id],
    )

    if (!targetUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ user: targetUser })
  } catch (error) {
    console.error("[v0] Get user error:", error)
    return NextResponse.json({ error: "An error occurred while fetching user" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params
    const data = await request.json()

    let sql = `UPDATE users SET email = ?, full_name = ?, role = ?, department = ?, status = ?`
    const queryParams: any[] = [
      data.email,
      data.full_name,
      data.role,
      data.department || null,
      data.status || 'active',
    ]

    // Update password if provided
    if (data.password) {
      const hashedPassword = await bcrypt.hash(data.password, 10)
      sql += `, password = ?`
      queryParams.push(hashedPassword)
    }

    sql += ` WHERE id = ?`
    queryParams.push(id)

    await query(sql, queryParams)

    await logActivity(user.id, "update_user", "user", Number.parseInt(id), `Updated user: ${data.username}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update user error:", error)
    return NextResponse.json({ error: "An error occurred while updating user" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    const targetUser = await queryOne<any>("SELECT username FROM users WHERE id = ?", [id])

    await query("DELETE FROM users WHERE id = ?", [id])

    await logActivity(user.id, "delete_user", "user", Number.parseInt(id), `Deleted user: ${targetUser?.username}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete user error:", error)
    return NextResponse.json({ error: "An error occurred while deleting user" }, { status: 500 })
  }
}
