import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { id } = await params

    const asset = await queryOne<any>(
      `SELECT a.*, 
              ac.name as category_name,
              d.name as department_name,
              u.full_name as assigned_to_name
       FROM assets a
       LEFT JOIN asset_categories ac ON a.category_id = ac.id
       LEFT JOIN departments d ON a.department_id = d.id
       LEFT JOIN users u ON a.assigned_to = u.id
       WHERE a.id = ?`,
      [id],
    )

    if (!asset) {
      return NextResponse.json({ error: "Asset not found" }, { status: 404 })
    }

    // Get maintenance history
    const maintenanceHistory = await query<any[]>(
      `SELECT mh.*, u.full_name as performed_by_name
       FROM maintenance_history mh
       LEFT JOIN users u ON mh.performed_by = u.id
       WHERE mh.asset_id = ?
       ORDER BY mh.performed_date DESC`,
      [id],
    )

    // Get scheduled maintenance
    const scheduledMaintenance = await query<any[]>(
      `SELECT ms.*, u.full_name as assigned_to_name
       FROM maintenance_schedules ms
       LEFT JOIN users u ON ms.assigned_to = u.id
       WHERE ms.asset_id = ?
       ORDER BY ms.scheduled_date ASC`,
      [id],
    )

    return NextResponse.json({
      asset,
      maintenanceHistory,
      scheduledMaintenance,
    })
  } catch (error) {
    console.error("[v0] Get asset error:", error)
    return NextResponse.json({ error: "An error occurred while fetching asset" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params
    const existing = await queryOne<any>(`SELECT * FROM assets WHERE id = ?`, [id])
    if (!existing) return NextResponse.json({ error: "Asset not found" }, { status: 404 })

    const contentType = request.headers.get("content-type") || ""
    let data: any = {}
    let newImageUrl: string | null = null
    let removeImage = false

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData()
      form.forEach((value, key) => {
        if (key === "image") return
        data[key] = String(value)
      })

      if (form.get("remove_image") === "1" || form.get("remove_image") === "true") removeImage = true

      const image = form.get("image") as Blob | null
      if (image && (image as any).size) {
        try {
          const buffer = Buffer.from(await image.arrayBuffer())
          const fs = await import("fs/promises")
          const path = await import("path")
          const uploadsDir = path.join(process.cwd(), "public", "uploads")
          await fs.mkdir(uploadsDir, { recursive: true })
          const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
          const ext = (image as any).type?.split("/")[1] || "jpg"
          const filename = `${unique}.${ext}`
          const filepath = path.join(uploadsDir, filename)
          await fs.writeFile(filepath, buffer)
          newImageUrl = `/uploads/${filename}`
        } catch (fileErr) {
          console.error("[v0] Failed to save uploaded image:", fileErr)
        }
      }
    } else {
      data = await request.json()
      removeImage = data.remove_image === true || data.remove_image === "1" || data.remove_image === "true"
    }

    // Build update parts
    const fields: string[] = []
    const paramsArr: any[] = []

    const updatable = [
      "asset_code",
      "name",
      "description",
      "category_id",
      "department_id",
      "assigned_to",
      "purchase_date",
      "purchase_cost",
      "supplier",
      "warranty_expiry",
      "location",
      "status",
      "condition_rating",
      "serial_number",
      "model",
      "brand",
      "notes",
      "quantity",
    ]

    // Check if quantity column exists in the database
    let quantityColumnExists = false
    try {
      const columnCheck = await queryOne<any>(
        `SELECT COUNT(*) as count 
         FROM INFORMATION_SCHEMA.COLUMNS 
         WHERE TABLE_SCHEMA = DATABASE() 
           AND TABLE_NAME = 'assets' 
           AND COLUMN_NAME = 'quantity'`
      )
      quantityColumnExists = columnCheck && columnCheck.count > 0
    } catch (e) {
      console.warn("[v0] Could not check for quantity column, assuming it doesn't exist")
      quantityColumnExists = false
    }

    updatable.forEach((k) => {
      if (data[k] !== undefined) {
        // Skip quantity if column doesn't exist or if it's not a valid number
        if (k === "quantity") {
          if (!quantityColumnExists) {
            console.warn("[v0] Quantity column does not exist, skipping quantity update. Run migration script: scripts/004_add_quantity_to_assets.sql")
            return // Skip this field
          }
          try {
            const qty = data[k] === "" || data[k] === null || data[k] === undefined ? 1 : Number.parseInt(String(data[k]), 10)
            if (!isNaN(qty) && qty > 0) {
              fields.push(`${k} = ?`)
              paramsArr.push(qty)
            }
          } catch (e) {
            console.warn("[v0] Invalid quantity value, skipping:", data[k])
          }
        } else {
          fields.push(`${k} = ?`)
          paramsArr.push(data[k] === "" ? null : data[k])
        }
      }
    })

    if (newImageUrl) {
      fields.push("image_url = ?")
      paramsArr.push(newImageUrl)
    } else if (removeImage) {
      fields.push("image_url = ?")
      paramsArr.push(null)
    }

    if (fields.length === 0) {
      return NextResponse.json({ success: true, message: "No changes" })
    }

    paramsArr.push(id)

    // Check if assigned_to is being changed to auto-update status
    const isAssigning = data.assigned_to !== undefined && data.assigned_to !== null && data.assigned_to !== ""
    const isUnassigning = data.assigned_to !== undefined && (data.assigned_to === null || data.assigned_to === "")
    const wasAssigned = existing.assigned_to !== null && existing.assigned_to !== undefined

    try {
      await query(`UPDATE assets SET ${fields.join(", ")} WHERE id = ?`, paramsArr)
    } catch (dbError: any) {
      console.error("[v0] Database update error:", dbError)
      // If quantity column error and we haven't checked yet, try removing quantity and retrying
      if (dbError.message && (dbError.message.includes("quantity") || dbError.message.includes("Unknown column"))) {
        // Remove quantity from fields if it exists and retry
        const quantityIndex = fields.findIndex(f => f.startsWith("quantity"))
        if (quantityIndex >= 0) {
          fields.splice(quantityIndex, 1)
          paramsArr.splice(quantityIndex, 1)
          // Update the id parameter position
          paramsArr[paramsArr.length - 1] = id
          console.warn("[v0] Quantity column not found, retrying update without quantity field")
          try {
            await query(`UPDATE assets SET ${fields.join(", ")} WHERE id = ?`, paramsArr)
            console.warn("[v0] Update succeeded after removing quantity field. Please run migration: scripts/004_add_quantity_to_assets.sql")
          } catch (retryError) {
            throw dbError // Throw original error if retry also fails
          }
        } else {
          throw dbError
        }
      } else {
        throw dbError
      }
    }

    // Auto-update asset status based on assignment
    try {
      if (isAssigning && existing.status !== "maintenance") {
        // When assigning to a user, set status to in_use (unless already in maintenance)
        await query(`UPDATE assets SET status = 'in_use' WHERE id = ?`, [id])
        await logActivity(user.id, "update_asset_status", "asset", Number.parseInt(id), `Set asset status to in_use when assigned to user`)
      } else if (isUnassigning && wasAssigned && existing.status === "in_use") {
        // When unassigning, set status to available (only if it was in_use)
        await query(`UPDATE assets SET status = 'available' WHERE id = ?`, [id])
        await logActivity(user.id, "update_asset_status", "asset", Number.parseInt(id), `Set asset status to available when unassigned from user`)
      }
    } catch (statusError) {
      console.error("[v0] Failed to auto-update asset status:", statusError)
    }

    // If image was replaced or removed, delete previous file
    if ((newImageUrl || removeImage) && existing.image_url) {
      try {
        const path = await import("path")
        const fs = await import("fs/promises")
        const prev = existing.image_url.replace(/^\//, "") // remove leading slash
        const filePath = path.join(process.cwd(), "public", prev)
        await fs.rm(filePath)
      } catch (delErr) {
        console.warn('[v0] Failed to delete previous image', delErr)
      }
    }

    await logActivity(user.id, "update_asset", "asset", Number.parseInt(id), `Updated asset: ${existing.name}`)

    return NextResponse.json({ success: true, id, image_url: newImageUrl })
  } catch (error: any) {
    console.error("[v0] Update asset error:", error)
    const errorMessage = error?.message || "An error occurred while updating asset"
    console.error("[v0] Full error details:", error)
    return NextResponse.json({
      error: errorMessage,
      details: process.env.NODE_ENV === "development" ? error?.stack : undefined
    }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getCurrentUser()

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = await params

    const asset = await queryOne<any>("SELECT name FROM assets WHERE id = ?", [id])

    await query("DELETE FROM assets WHERE id = ?", [id])

    await logActivity(user.id, "delete_asset", "asset", Number.parseInt(id), `Deleted asset: ${asset?.name}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete asset error:", error)
    return NextResponse.json({ error: "An error occurred while deleting asset" }, { status: 500 })
  }
}
