import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const categories = await query<any[]>("SELECT * FROM asset_categories ORDER BY name ASC")

    return NextResponse.json({ categories })
  } catch (error) {
    console.error("[v0] Get categories error:", error)
    return NextResponse.json({ error: "An error occurred while fetching categories" }, { status: 500 })
  }
}
