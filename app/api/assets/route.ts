// // import { NextResponse } from "next/server"
// // import { getCurrentUser, logActivity } from "@/lib/auth"
// // import { query } from "@/lib/db"

// // export async function GET(request: Request) {
// //   try {
// //     const user = await getCurrentUser()

// //     if (!user) {
// //       return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
// //     }

// //     const { searchParams } = new URL(request.url)
// //     const search = searchParams.get("search")
// //     const category = searchParams.get("category")
// //     const department = searchParams.get("department")
// //     const status = searchParams.get("status")
// //     const page = Number.parseInt(searchParams.get("page") || "1")
// //     const limit = Number.parseInt(searchParams.get("limit") || "10")
// //     const offset = (page - 1) * limit

// //     let sql = `
// //       SELECT a.*,
// //              ac.name as category_name,
// //              d.name as department_name,
// //              u.full_name as assigned_to_name
// //       FROM assets a
// //       LEFT JOIN asset_categories ac ON a.category_id = ac.id
// //       LEFT JOIN departments d ON a.department_id = d.id
// //       LEFT JOIN users u ON a.assigned_to = u.id
// //       WHERE 1=1
// //     `
// //     const params: any[] = []

// //     // Filter assets by department for department_head users
// //     if (user.role === "department_head" && user.department)  {
// //       if (user.department) { 
// //         // Try to find department by name first
// //         let deptQuery = await query<any[]>("SELECT id FROM departments WHERE name = ?", [user.department])
// //         if (deptQuery.length === 0) {
// //           // If not found by name, try to find by ID (in case department field contains ID)
// //           deptQuery = await query<any[]>("SELECT id FROM departments WHERE id = ?", [user.department])
// //         }
// //         if (deptQuery.length > 0) {
// //           const deptId = deptQuery[0].id
// //           sql += ` AND a.department_id = ?`
// //           params.push(deptId)
// //         } else {
// //           console.warn(`[v0] Department not found for department_head user: ${user.department}`)
// //         }
// //       } else {
// //         console.warn(`[v0] Department head user ${user.id} has no department assigned`)
// //       }
// //     }

// //     if (search) {
// //       sql += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.description LIKE ?)`
// //       const searchTerm = `%${search}%`
// //       params.push(searchTerm, searchTerm, searchTerm)
// //     }

// //     if (category) {
// //       sql += ` AND a.category_id = ?`
// //       params.push(category)
// //     }

// //     if (department) {
// //       sql += ` AND a.department_id = ?`
// //       params.push(department)
// //     }

// //     if (status) {
// //       sql += ` AND a.status = ?`
// //       params.push(status)
// //     }

// //     // Count total
// //     const countSql = sql.replace(
// //       "SELECT a.*, ac.name as category_name, d.name as department_name, u.full_name as assigned_to_name",
// //       "SELECT COUNT(*) as total",
// //     )
// //     const [countResult] = await query<any[]>(countSql, params)
// //     const total = countResult.total

// //     // Get paginated results
// //     sql += ` ORDER BY a.created_at DESC LIMIT ? OFFSET ?`
// //     params.push(limit, offset)

// //     const assets = await query<any[]>(sql, params)

// //     return NextResponse.json({
// //       assets,
// //       pagination: {
// //         page,
// //         limit,
// //         total,
// //         totalPages: Math.ceil(total / limit),
// //       },
// //     })
// //   } catch (error) {
// //     console.error("[v0] Get assets error:", error)
// //     return NextResponse.json({ error: "An error occurred while fetching assets" }, { status: 500 })
// //   }
// // }

// // export async function POST(request: Request) {
// //   try {
// //     const user = await getCurrentUser()

// //     if (!user || (user.role !== "admin" && user.role !== "department_head")) {
// //       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
// //     }

// //     // Support both JSON and multipart/form-data (for image uploads)
// //     const contentType = request.headers.get("content-type") || ""
// //     let data: any = {}
// //     let imageUrl: string | null = null

// //     if (contentType.includes("multipart/form-data")) {
// //       const form = await request.formData()
// //       // Convert form fields
// //       form.forEach((value, key) => {
// //         if (key === "image") return
// //         data[key] = String(value)
// //       })

// //       const image = form.get("image") as Blob | null
// //       if (image && (image as any).size) {
// //         try {
// //           // Save file to public/uploads
// //           const buffer = Buffer.from(await image.arrayBuffer())
// //           const fs = await import("fs/promises")
// //           const path = await import("path")
// //           const uploadsDir = path.join(process.cwd(), "public", "uploads")
// //           await fs.mkdir(uploadsDir, { recursive: true })
// //           const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
// //           const ext = (image as any).type?.split("/")[1] || "jpg"
// //           const filename = `${unique}.${ext}`
// //           const filepath = path.join(uploadsDir, filename)
// //           await fs.writeFile(filepath, buffer)
// //           imageUrl = `/uploads/${filename}`
// //         } catch (fileErr) {
// //           console.error("[v0] Failed to save uploaded image:", fileErr)
// //         }
// //       }
// //     } else {
// //       data = await request.json()
// //     }

// //     // Auto-set status to in_use if asset is assigned to a user (unless explicitly set to maintenance)
// //     let assetStatus = data.status || "available"
// //     if (data.assigned_to && assetStatus !== "maintenance") {
// //       assetStatus = "in_use"
// //     }

// //     // Check if quantity column exists
// //     let quantityColumnExists = false
// //     let quantityValue = data.quantity || 1
// //     try {
// //       const columnCheck = await queryOne<any>(
// //         `SELECT COUNT(*) as count 
// //          FROM INFORMATION_SCHEMA.COLUMNS 
// //          WHERE TABLE_SCHEMA = DATABASE() 
// //            AND TABLE_NAME = 'assets' 
// //            AND COLUMN_NAME = 'quantity'`  
// //       )
// //       quantityColumnExists = columnCheck && columnCheck.count > 0
// //     } catch (e) {
// //       console.warn("[v0] Could not check for quantity column, assuming it doesn't exist")
// //       quantityColumnExists = false
// //     }

// //     // Build insert query based on whether quantity column exists
// //     let insertSql: string
// //     let insertParams: any[]

// //     if (quantityColumnExists) {
// //       insertSql = `INSERT INTO assets (
// //         asset_code, name, description, category_id, department_id,
// //         assigned_to, purchase_date, purchase_cost, supplier, warranty_expiry,
// //         location, status, condition_rating, serial_number, model, brand, notes, quantity, image_url
// //       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
// //       insertParams = [
// //         data.asset_code,
// //         data.name,
// //         data.description,
// //         data.category_id,
// //         data.department_id,
// //         data.assigned_to || null,
// //         data.purchase_date,
// //         data.purchase_cost,
// //         data.supplier,
// //         data.warranty_expiry || null,
// //         data.location,
// //         assetStatus,
// //         data.condition_rating,
// //         data.serial_number || null,
// //         data.model || null,
// //         data.brand || null,
// //         data.notes || null,
// //         quantityValue,
// //         imageUrl || null,
// //       ]
// //     } else {
// //       console.warn("[v0] Quantity column does not exist, creating asset without quantity. Run migration: scripts/004_add_quantity_to_assets.sql")
// //       insertSql = `INSERT INTO assets (
// //         asset_code, name, description, category_id, department_id,
// //         assigned_to, purchase_date, purchase_cost, supplier, warranty_expiry,
// //         location, status, condition_rating, serial_number, model, brand, notes, image_url
// //       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
// //       insertParams = [
// //         data.asset_code,
// //         data.name,
// //         data.description,
// //         data.category_id,
// //         data.department_id,
// //         data.assigned_to || null,
// //         data.purchase_date,
// //         data.purchase_cost,
// //         data.supplier,
// //         data.warranty_expiry || null,
// //         data.location,
// //         assetStatus,
// //         data.condition_rating,
// //         data.serial_number || null,
// //         data.model || null,
// //         data.brand || null,
// //         data.notes || null,
// //         imageUrl || null,
// //       ]
// //     }

// //     const result = await query<any>(insertSql, insertParams)

// //     await logActivity(user.id, "create_asset", "asset", result.insertId, `Created asset: ${data.name}`)

// //     // Log status auto-update if it was changed
// //     if (data.assigned_to && assetStatus === "in_use" && data.status !== "in_use") {
// //       await logActivity(user.id, "update_asset_status", "asset", result.insertId, `Set asset status to in_use when created with assignment`)
// //     }

// //     return NextResponse.json({
// //       success: true,
// //       id: result.insertId,
// //       image_url: imageUrl,
// //     })
// //   } catch (error) {
// //     console.error("[v0] Create asset error:", error)
// //     return NextResponse.json({ error: "An error occurred while creating asset" }, { status: 500 })
// //   }
// // }


// import { NextResponse } from "next/server"
// import { getCurrentUser, logActivity } from "@/lib/auth"
// import { query } from "@/lib/db"

// export async function GET(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user) {
//       return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
//     }

//     const { searchParams } = new URL(request.url)
//     const search = searchParams.get("search")
//     const category = searchParams.get("category")
//     const status = searchParams.get("status")
//     const page = Number.parseInt(searchParams.get("page") || "1")
//     const limit = Number.parseInt(searchParams.get("limit") || "10")
//     const offset = (page - 1) * limit

//     let sql = `
//       SELECT a.*,
//              ac.name AS category_name,
//              d.name AS department_name,
//              u.full_name AS assigned_to_name
//       FROM assets a
//       LEFT JOIN asset_categories ac ON a.category_id = ac.id
//       LEFT JOIN departments d ON a.department_id = d.id
//       LEFT JOIN users u ON a.assigned_to = u.id
//       WHERE 1=1
//     `
//     const params: any[] = []

//     /* ✅ FORCE department filter for department_head */
//     if (user.role === "department_head") {
//       if (!user.department) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       const dept = await query<any[]>(
//         "SELECT id FROM departments WHERE id = ? OR name = ?",
//         [user.department, user.department]
//       )

//       if (dept.length === 0) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       sql += ` AND a.department_id = ?`
//       params.push(dept[0].id)
//     }

//     if (search) {
//       sql += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.description LIKE ?)`
//       const term = `%${search}%`
//       params.push(term, term, term)
//     }

//     if (category) {
//       sql += ` AND a.category_id = ?`
//       params.push(category)
//     }

//     if (status) {
//       sql += ` AND a.status = ?`
//       params.push(status)
//     }

//     const countSql = `
//       SELECT COUNT(*) AS total
//       FROM (${sql}) AS sub
//     `
//     const [{ total }] = await query<any[]>(countSql, params)

//     sql += ` ORDER BY a.created_at DESC LIMIT ? OFFSET ?`
//     params.push(limit, offset)

//     const assets = await query<any[]>(sql, params)

//     return NextResponse.json({
//       assets,
//       pagination: {
//         page,
//         limit,
//         total,
//         totalPages: Math.ceil(total / limit),
//       },
//     })
//   } catch (error) {
//     console.error("[v0] Get assets error:", error)
//     return NextResponse.json({ error: "An error occurred while fetching assets" }, { status: 500 })
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user || (user.role !== "admin" && user.role !== "department_head")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
//     }

//     const data = await request.json()

//     let status = data.status || "available"
//     if (data.assigned_to && status !== "maintenance") {
//       status = "in_use"
//     }

//     const result = await query<any>(
//       `INSERT INTO assets (
//         asset_code, name, description, category_id, department_id,
//         assigned_to, purchase_date, purchase_cost, supplier,
//         warranty_expiry, location, status, condition_rating,
//         serial_number, model, brand, notes
//       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         data.asset_code,
//         data.name,
//         data.description,
//         data.category_id,
//         data.department_id,
//         data.assigned_to || null,
//         data.purchase_date,
//         data.purchase_cost,
//         data.supplier,
//         data.warranty_expiry || null,
//         data.location,
//         status,
//         data.condition_rating,
//         data.serial_number || null,
//         data.model || null,
//         data.brand || null,
//         data.notes || null,
//       ]
//     )

//     await logActivity(user.id, "create_asset", "asset", result.insertId, `Created asset: ${data.name}`)

//     return NextResponse.json({ success: true, id: result.insertId })
//   } catch (error) {
//     console.error("[v0] Create asset error:", error)
//     return NextResponse.json({ error: "An error occurred while creating asset" }, { status: 500 })
//   }
// }




// import { NextResponse } from "next/server"
// import { getCurrentUser, logActivity } from "@/lib/auth"
// import { query } from "@/lib/db"

// export async function GET(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user) {
//       return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
//     }

//     const { searchParams } = new URL(request.url)
//     const search = searchParams.get("search")
//     const category = searchParams.get("category")
//     const status = searchParams.get("status")
//     const department = searchParams.get("department") // <-- added
//     const page = Number.parseInt(searchParams.get("page") || "1")
//     const limit = Number.parseInt(searchParams.get("limit") || "10")
//     const offset = (page - 1) * limit

//     let sql = `
//       SELECT a.*,
//              ac.name AS category_name,
//              d.name AS department_name,
//              u.full_name AS assigned_to_name
//       FROM assets a
//       LEFT JOIN asset_categories ac ON a.category_id = ac.id
//       LEFT JOIN departments d ON a.department_id = d.id
//       LEFT JOIN users u ON a.assigned_to = u.id
//       WHERE 1=1
//     `
//     const params: any[] = []

//     /* ✅ FORCE department filter for department_head */
//     if (user.role === "department_head") {
//       if (!user.department) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       const dept = await query<any[]>(
//         "SELECT id FROM departments WHERE id = ? OR name = ?",
//         [user.department, user.department]
//       )

//       if (dept.length === 0) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       sql += ` AND a.department_id = ?`
//       params.push(dept[0].id)
//     }

//     /* ✅ Department filter for admins */
//     if (user.role === "admin" && department && department !== "all") {
//       sql += ` AND a.department_id = ?`
//       params.push(Number(department))
//     }

//     if (search) {
//       sql += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.description LIKE ?)`
//       const term = `%${search}%`
//       params.push(term, term, term)
//     }

//     if (category && category !== "all") {
//       sql += ` AND a.category_id = ?`
//       params.push(category)
//     }

//     if (status && status !== "all") {
//       sql += ` AND a.status = ?`
//       params.push(status)
//     }

//     const countSql = `
//       SELECT COUNT(*) AS total
//       FROM (${sql}) AS sub
//     `
//     const [{ total }] = await query<any[]>(countSql, params)

//     sql += ` ORDER BY a.created_at DESC LIMIT ? OFFSET ?`
//     params.push(limit, offset)

//     const assets = await query<any[]>(sql, params)

//     return NextResponse.json({
//       assets,
//       pagination: {
//         page,
//         limit,
//         total,
//         totalPages: Math.ceil(total / limit),
//       },
//     })
//   } catch (error) {
//     console.error("[v0] Get assets error:", error)
//     return NextResponse.json({ error: "An error occurred while fetching assets" }, { status: 500 })
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user || (user.role !== "admin" && user.role !== "department_head")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
//     }

//     const data = await request.json()

//     let status = data.status || "available"
//     if (data.assigned_to && status !== "maintenance") {
//       status = "in_use"
//     }

//     const result = await query<any>(
//       `INSERT INTO assets (
//         asset_code, name, description, category_id, department_id,
//         assigned_to, purchase_date, purchase_cost, supplier,
//         warranty_expiry, location, status, condition_rating,
//         serial_number, model, brand, notes
//       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         data.asset_code,
//         data.name,
//         data.description,
//         data.category_id,
//         data.department_id,
//         data.assigned_to || null,
//         data.purchase_date,
//         data.purchase_cost,
//         data.supplier,
//         data.warranty_expiry || null,
//         data.location,
//         status,
//         data.condition_rating,
//         data.serial_number || null,
//         data.model || null,
//         data.brand || null,
//         data.notes || null,
//       ]
//     )

//     await logActivity(user.id, "create_asset", "asset", result.insertId, `Created asset: ${data.name}`)

//     return NextResponse.json({ success: true, id: result.insertId })
//   } catch (error) {
//     console.error("[v0] Create asset error:", error)
//     return NextResponse.json({ error: "An error occurred while creating asset" }, { status: 500 })
//   }
// }



// import { NextResponse } from "next/server"
// import { getCurrentUser, logActivity } from "@/lib/auth"
// import { query } from "@/lib/db"

// export async function GET(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user) {
//       return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
//     }

//     const { searchParams } = new URL(request.url)
//     const search = searchParams.get("search")
//     const category = searchParams.get("category")
//     const status = searchParams.get("status")
//     const department = searchParams.get("department")
//     const page = Number.parseInt(searchParams.get("page") || "1")
//     const limit = Number.parseInt(searchParams.get("limit") || "10")
//     const offset = (page - 1) * limit

//     let sql = `
//       SELECT a.*,
//              ac.name AS category_name,
//              d.name AS department_name,
//              u.full_name AS assigned_to_name
//       FROM assets a
//       LEFT JOIN asset_categories ac ON a.category_id = ac.id
//       LEFT JOIN departments d ON a.department_id = d.id
//       LEFT JOIN users u ON a.assigned_to = u.id
//       WHERE 1=1
//     `
//     const params: any[] = []

//     /* ✅ FORCE department filter for department_head */
//     if (user.role === "department_head") {
//       if (!user.department) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       const dept = await query<any[]>(
//         "SELECT id FROM departments WHERE id = ? OR name = ?",
//         [user.department, user.department]
//       )

//       if (dept.length === 0) {
//         return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
//       }

//       sql += ` AND a.department_id = ?`
//       params.push(dept[0].id)
//     }

//     /* ✅ Department filter for admins */
//     if (user.role === "admin" && department && department !== "all") {
//       sql += ` AND a.department_id = ?`
//       params.push(Number(department))
//     }

//     /* Filters for search, category, and status */
//     if (search) {
//       sql += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.description LIKE ?)`
//       const term = `%${search}%`
//       params.push(term, term, term)
//     }

//     if (category && category !== "all") {
//       sql += ` AND a.category_id = ?`
//       params.push(category)
//     }

//     if (status && status !== "all") {
//       sql += ` AND a.status = ?`
//       params.push(status)
//     }

//     /* Pagination */
//     const countSql = `SELECT COUNT(*) AS total FROM (${sql}) AS sub`
//     const [{ total }] = await query<any[]>(countSql, params)

//     sql += ` ORDER BY a.created_at DESC LIMIT ? OFFSET ?`
//     params.push(limit, offset)

//     const assets = await query<any[]>(sql, params)

//     return NextResponse.json({
//       assets,
//       pagination: {
//         page,
//         limit,
//         total,
//         totalPages: Math.ceil(total / limit),
//       },
//     })
//   } catch (error) {
//     console.error("[v0] Get assets error:", error)
//     return NextResponse.json({ error: "An error occurred while fetching assets" }, { status: 500 })
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user || (user.role !== "admin" && user.role !== "department_head")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
//     }

//     const data = await request.json()

//     let status = data.status || "available"
//     if (data.assigned_to && status !== "maintenance") {
//       status = "in_use"
//     }

//     const result = await query<any>(
//       `INSERT INTO assets (
//         asset_code, name, description, category_id, department_id,
//         assigned_to, purchase_date, purchase_cost, supplier,
//         warranty_expiry, location, status, condition_rating,
//         serial_number, model, brand, notes
//       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         data.asset_code,
//         data.name,
//         data.description,
//         data.category_id,
//         data.department_id,
//         data.assigned_to || null,
//         data.purchase_date,
//         data.purchase_cost,
//         data.supplier,
//         data.warranty_expiry || null,
//         data.location,
//         status,
//         data.condition_rating,
//         data.serial_number || null,
//         data.model || null,
//         data.brand || null,
//         data.notes || null,
//       ]
//     )

//     await logActivity(user.id, "create_asset", "asset", result.insertId, `Created asset: ${data.name}`)

//     return NextResponse.json({ success: true, id: result.insertId })
//   } catch (error) {
//     console.error("[v0] Create asset error:", error)
//     return NextResponse.json({ error: "An error occurred while creating asset" }, { status: 500 })
//   }
// }


import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const filter = searchParams.get("filter") // combined filter
    const category = searchParams.get("category")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const offset = (page - 1) * limit

    let sql = `
      SELECT a.*,
             ac.name AS category_name,
             d.name AS department_name,
             u.full_name AS assigned_to_name
      FROM assets a
      LEFT JOIN asset_categories ac ON a.category_id = ac.id
      LEFT JOIN departments d ON a.department_id = d.id
      LEFT JOIN users u ON a.assigned_to = u.id
      WHERE 1=1
    `
    const params: any[] = []

    // Department head: force filter to their department
    if (user.role === "department_head") {
      if (!user.department) {
        return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
      }

      const dept = await query<any[]>(
        "SELECT id FROM departments WHERE id = ? OR name = ?",
        [user.department, user.department]
      )

      if (dept.length === 0) {
        return NextResponse.json({ assets: [], pagination: { page, limit, total: 0, totalPages: 0 } })
      }

      sql += ` AND a.department_id = ?`
      params.push(dept[0].id)
    } else if (filter && filter !== "all") {
      // Combined filter for admins and custodians
      if (filter.startsWith("department_")) {
        const deptId = Number(filter.replace("department_", ""))
        sql += ` AND a.department_id = ?`
        params.push(deptId)
      } else {
        // status filter
        sql += ` AND a.status = ?`
        params.push(filter)
      }
    }

    // Search
    if (search) {
      sql += ` AND (a.name LIKE ? OR a.asset_code LIKE ? OR a.description LIKE ?)`
      const term = `%${search}%`
      params.push(term, term, term)
    }

    // Category filter
    if (category && category !== "all") {
      sql += ` AND a.category_id = ?`
      params.push(category)
    }

    // Pagination
    const countSql = `SELECT COUNT(*) AS total FROM (${sql}) AS sub`
    const [{ total }] = await query<any[]>(countSql, params)

    sql += ` ORDER BY a.created_at DESC LIMIT ? OFFSET ?`
    params.push(limit, offset)

    const assets = await query<any[]>(sql, params)

    return NextResponse.json({
      assets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("[v0] Get assets error:", error)
    return NextResponse.json({ error: "An error occurred while fetching assets" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const data = await request.json()

    let status = data.status || "available"
    if (data.assigned_to && status !== "maintenance") {
      status = "in_use"
    }

    const result = await query<any>(
      `INSERT INTO assets (
        asset_code, name, description, category_id, department_id,
        assigned_to, purchase_date, purchase_cost, supplier,
        warranty_expiry, location, status, condition_rating,
        serial_number, model, brand, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.asset_code,
        data.name,
        data.description,
        data.category_id,
        data.department_id,
        data.assigned_to || null,
        data.purchase_date,
        data.purchase_cost,
        data.supplier,
        data.warranty_expiry || null,
        data.location,
        status,
        data.condition_rating,
        data.serial_number || null,
        data.model || null,
        data.brand || null,
        data.notes || null,
      ]
    )

    await logActivity(user.id, "create_asset", "asset", result.insertId, `Created asset: ${data.name}`)

    return NextResponse.json({ success: true, id: result.insertId })
  } catch (error) {
    console.error("[v0] Create asset error:", error)
    return NextResponse.json({ error: "An error occurred while creating asset" }, { status: 500 })
  }
}
