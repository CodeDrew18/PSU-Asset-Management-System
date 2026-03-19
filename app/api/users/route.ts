import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head" && user.role !== "custodian")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const role = searchParams.get("role")
    const department = searchParams.get("department")

    let sql = `
      SELECT u.id, u.email, u.full_name, u.role, u.department, u.status, u.created_at,
             d.id as department_id, d.name as department_name
      FROM users u
      LEFT JOIN departments d ON u.department = d.name
      WHERE u.status = 'active'
    `
    const params: any[] = []

    if (role) {
      sql += " AND u.role = ?"
      params.push(role)
    }

    if (department) {
      // allow department filter by id, exact name/code, or partial match against department name
      if (/^\d+$/.test(department)) {
        sql += " AND d.id = ?"
        params.push(Number(department))
      } else {
        sql += " AND (u.department = ? OR d.name LIKE CONCAT('%', ?, '%') OR d.code = ?)"
        params.push(department, department, department)
      }
    }

    // Department heads and custodians can only see users in their department
    if ((user.role === "department_head" || user.role === "custodian") && user.department) {
      sql += " AND (u.department = ? OR d.name LIKE CONCAT('%', ?, '%') OR d.code = ?)"
      params.push(user.department, user.department, user.department)
    }

    sql += " ORDER BY u.full_name ASC"

    const users = await query<any[]>(sql, params)

    console.log("[v0] Fetched users:", users.length, "for role:", user.role)

    return NextResponse.json({ users })
  } catch (error) {
    console.error("[v0] Get users error:", error)
    return NextResponse.json({ error: "An error occurred while fetching users" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const data = await request.json()

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10)

    const result = await query(
      `INSERT INTO users (email, password, full_name, role, department, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.email, hashedPassword, data.full_name, data.role, data.department || null, 'active'],
    )

    await logActivity(user.id, "create_user", "user", result.insertId, `Created user: ${data.email}`)

    return NextResponse.json({ success: true, userId: result.insertId })
  } catch (error) {
    console.error("[v0] Create user error:", error)
    return NextResponse.json({ error: "An error occurred while creating user" }, { status: 500 })
  }
}
