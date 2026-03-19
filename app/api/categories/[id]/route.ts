import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params
    const data = await request.json()

    await query("UPDATE asset_categories SET name = ?, description = ? WHERE id = ?", [
      data.name,
      data.description || null,
      id,
    ])

    await logActivity(
      user.id,
      "update_category",
      "asset_category",
      Number.parseInt(id),
      `Updated category: ${data.name}`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update category error:", error)
    return NextResponse.json({ error: "An error occurred while updating category" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    const category = await queryOne<any>("SELECT name FROM asset_categories WHERE id = ?", [id])

    await query("DELETE FROM asset_categories WHERE id = ?", [id])

    await logActivity(
      user.id,
      "delete_category",
      "asset_category",
      Number.parseInt(id),
      `Deleted category: ${category?.name}`,
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete category error:", error)
    return NextResponse.json({ error: "An error occurred while deleting category" }, { status: 500 })
  }
}
