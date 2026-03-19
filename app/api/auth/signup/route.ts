import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { hashPassword, logActivity } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, full_name, phone, department, role } = body

    // Validate required fields
    if (!email || !password || !full_name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Validate password length
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters long" }, { status: 400 })
    }

    // Validate role
    const validRoles = ["admin", "department_head", "custodian", "viewer"]
    if (role && !validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 })
    }

    // Prevent non-admins from creating admin accounts
    if (role === "admin") {
      return NextResponse.json({ error: "Admin accounts can only be created by existing admins" }, { status: 403 })
    }

    // Check if user already exists
    const existingUser = await query("SELECT id FROM users WHERE email = ?", [email])
    if (existingUser.length > 0) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Insert new user
    const result = await query(
      `INSERT INTO users (email, password_hash, full_name, phone, department, role, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [email, hashedPassword, full_name, phone || null, department || null, role || "viewer", "active"],
    )

    const userId = (result as any).insertId

    // Log activity
    await logActivity(userId, "user_created", "user", userId, `New user registered: ${email}`)

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        user: {
          id: userId,
          email,
          full_name,
          role: role || "viewer",
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
