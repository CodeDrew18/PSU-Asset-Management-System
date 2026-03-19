import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params
    const data = await request.json()

    await query(
      `UPDATE departments 
       SET name = ?, code = ?, building = ?, contact_email = ?, contact_phone = ?, head_user_id = ? 
       WHERE id = ?`,
      [
        data.name,
        data.code || null,
        data.building || null,
        data.contact_email || null,
        data.contact_phone || null,
        data.head_user_id || null,
        id,
      ],
    )

    await logActivity(
      user.id,
      "update_department",
      "department",
      Number.parseInt(id),
      `Updated department: ${data.name}`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update department error:", error)
    return NextResponse.json({ error: "An error occurred while updating department" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    const department = await queryOne<any>("SELECT name FROM departments WHERE id = ?", [id])

    await query("DELETE FROM departments WHERE id = ?", [id])

    await logActivity(
      user.id,
      "delete_department",
      "department",
      Number.parseInt(id),
      `Deleted department: ${department?.name}`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete department error:", error)
    return NextResponse.json({ error: "An error occurred while deleting department" }, { status: 500 })
  }
}
