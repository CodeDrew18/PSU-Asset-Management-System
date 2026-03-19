import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const departments = await query<any[]>(
      `SELECT d.*, u.full_name as head_name
       FROM departments d
       LEFT JOIN users u ON d.head_user_id = u.id
       ORDER BY d.name ASC`,
    )

    return NextResponse.json({ departments })
  } catch (error) {
    console.error("[v0] Get departments error:", error)
    return NextResponse.json({ error: "An error occurred while fetching departments" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const data = await request.json()

    const result = await query(
      `INSERT INTO departments (name, code, building, contact_email, contact_phone, head_user_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.code || null,
        data.building || null,
        data.contact_email || null,
        data.contact_phone || null,
        data.head_user_id || null,
      ],
    )

    await logActivity(user.id, "create_department", "department", result.insertId, `Created department: ${data.name}`)

    return NextResponse.json({ success: true, departmentId: result.insertId })
  } catch (error) {
    console.error("[v0] Create department error:", error)
    return NextResponse.json({ error: "An error occurred while creating department" }, { status: 500 })
  }
}
