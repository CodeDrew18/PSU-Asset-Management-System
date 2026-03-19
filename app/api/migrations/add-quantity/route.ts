import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"

export async function POST() {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    // Check if quantity column already exists
    const columnCheck = await queryOne<any>(
      `SELECT COUNT(*) as count 
       FROM INFORMATION_SCHEMA.COLUMNS 
       WHERE TABLE_SCHEMA = DATABASE() 
         AND TABLE_NAME = 'assets' 
         AND COLUMN_NAME = 'quantity'`
    )

    if (columnCheck && columnCheck.count > 0) {
      return NextResponse.json({
        message: "Quantity column already exists",
        success: true
      })
    }

    // Add the quantity column
    await query(`
      ALTER TABLE assets 
      ADD COLUMN quantity INT DEFAULT 1 AFTER notes
    `)

    // Update existing assets to have quantity of 1
    await query(`UPDATE assets SET quantity = 1 WHERE quantity IS NULL`)

    return NextResponse.json({
      message: "Quantity column added successfully",
      success: true
    })
  } catch (error: any) {
    console.error("[v0] Migration error:", error)
    return NextResponse.json({
      error: error?.message || "Failed to add quantity column",
      details: process.env.NODE_ENV === "development" ? error?.stack : undefined
    }, { status: 500 })
  }
}
