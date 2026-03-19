// // import { NextResponse } from "next/server"
// // import { getCurrentUser, logActivity } from "@/lib/auth"
// // import { query, queryOne } from "@/lib/db"

// // export async function POST(request: Request) {
// //   try {
// //     const user = await getCurrentUser()

// //     if (!user || (user.role !== "admin" && user.role !== "custodian" && user.role !== "department_head")) {
// //       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
// //     }

// //     // Accept JSON body with { id } or { scheduleId }
// //     const contentType = request.headers.get("content-type") || ""
// //     let body: any = {}

// //     if (contentType.includes("application/json")) {
// //       body = await request.json()
// //     } else {
// //       try {
// //         const text = await request.text()
// //         body = text ? JSON.parse(text) : {}
// //       } catch (e) {
// //         body = {}
// //       }
// //     }

// //     const idCandidate = body?.id ?? body?.scheduleId ?? body?.schedule_id
// //     console.log(`[v0] Complete maintenance (JSON) called by user ${user?.id} (role=${user?.role}) with body id=${idCandidate}`)

// //     const scheduleId = Number(idCandidate)
// //     if (!scheduleId || Number.isNaN(scheduleId)) {
// //       console.error(`[v0] Invalid schedule id provided in JSON body: ${idCandidate}`)
// //       // log headers to help trace callers
// //       console.log('[v0] Request headers:', Object.fromEntries(request.headers))
// //       return NextResponse.json({ error: `Invalid schedule id: ${idCandidate}` }, { status: 400 })
// //     }

// //     // Import helper dynamically and validate
// //     let completeMaintenanceByIdFn: any
// //     try {
// //       const mod = await import('@/lib/maintenance')
// //       completeMaintenanceByIdFn = mod?.completeMaintenanceById
// //       if (typeof completeMaintenanceByIdFn !== 'function') {
// //         console.error('[v0] completeMaintenanceById not found on imported module:', Object.keys(mod || {}))
// //         return NextResponse.json({ error: 'server_error' }, { status: 500 })
// //       }
// //     } catch (impErr) {
// //       console.error('[v0] Failed to import maintenance helper', impErr)
// //       return NextResponse.json({ error: 'server_error' }, { status: 500 })
// //     }

// //     const result = await completeMaintenanceByIdFn(scheduleId, user)
// //     return NextResponse.json(result)
// //   } catch (error) {
// //     console.error("[v0] Complete maintenance (JSON) error:", error)
// //     const message = error instanceof Error ? error.message : "An error occurred while completing maintenance"
// //     return NextResponse.json({ error: message }, { status: 500 })
// //   }
// // }



// import { NextResponse } from "next/server"
// import { getCurrentUser, logActivity } from "@/lib/auth"
// import { query, queryOne } from "@/lib/db"
// import { notifyUser } from "@/lib/notifications"

// export async function POST(request: Request) {
//   try {
//     const user = await getCurrentUser()

//     if (!user || (user.role !== "admin" && user.role !== "custodian" && user.role !== "department_head")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
//     }

//     const contentType = request.headers.get("content-type") || ""
//     let body: any = {}

//     if (contentType.includes("application/json")) {
//       body = await request.json()
//     } else {
//       try {
//         const text = await request.text()
//         body = text ? JSON.parse(text) : {}
//       } catch (e) {
//         body = {}
//       }
//     }

//     const idCandidate = body?.id ?? body?.scheduleId ?? body?.schedule_id
//     const isDisposal = body?.isDisposal ?? false

//     console.log(
//       `Complete maintenance called by user ${user?.id} (role=${user?.role}) for schedule_id=${idCandidate}, isDisposal=${isDisposal}`,
//     )

//     const scheduleId = Number(idCandidate)
//     if (!scheduleId || Number.isNaN(scheduleId)) {
//       console.error(`Invalid schedule id provided: ${idCandidate}`)
//       return NextResponse.json({ error: `Invalid schedule id: ${idCandidate}` }, { status: 400 })
//     }

//     // Fetch the maintenance schedule details
//     const schedule = await queryOne<any>(
//       `SELECT ms.id, ms.asset_id, ms.assigned_to, ms.created_by, a.name as asset_name
//        FROM maintenance_schedules ms
//        LEFT JOIN assets a ON ms.asset_id = a.id
//        WHERE ms.id = ?`,
//       [scheduleId],
//     )

//     if (!schedule) {
//       return NextResponse.json({ error: "Maintenance schedule not found" }, { status: 404 })
//     }

//     // Update maintenance schedule status to completed
//     const completedDate = new Date().toISOString()
//     await query(`UPDATE maintenance_schedules SET status = 'completed', completed_date = ? WHERE id = ?`, [
//       completedDate,
//       scheduleId,
//     ])

//     await logActivity(
//       user.id,
//       "complete_maintenance",
//       "maintenance_schedule",
//       scheduleId,
//       `Completed maintenance for asset ID: ${schedule.asset_id}`,
//     )

//     // If asset is marked for disposal, update asset status and notify department_head
//     if (isDisposal) {
//       await query(`UPDATE assets SET status = 'disposal' WHERE id = ?`, [schedule.asset_id])

//       await logActivity(
//         user.id,
//         "update_asset_status",
//         "asset",
//         schedule.asset_id,
//         `Asset marked for disposal after maintenance completion`,
//       )

//       // Get the department_head who created/assigned the maintenance
//       const createdByUser = await queryOne<any>(`SELECT id, role FROM users WHERE id = ?`, [schedule.created_by])

//       if (createdByUser && createdByUser.role === "department_head") {
//         try {
//           const title = "Asset Marked for Disposal"
//           const message = `${schedule.asset_name} has been completed and is ready for disposal. Please review and process accordingly.`
//           await notifyUser(schedule.created_by, title, message, "disposal", "asset_disposal", schedule.asset_id)
//           console.log(`Disposal notification sent to department_head user ${schedule.created_by}`)
//         } catch (notifyError) {
//           console.error("Failed to notify department head about disposal:", notifyError)
//         }
//       }
//     }

//     try {
//       await query(
//         `UPDATE notifications SET resolved = 1, resolved_at = NOW() WHERE reference_type = 'maintenance' AND reference_id = ? AND resolved = 0`,
//         [scheduleId],
//       )
//     } catch (notifError) {
//       console.warn("Failed to resolve notifications:", notifError)
//     }

//     return NextResponse.json({
//       success: true,
//       completedDate,
//       assetMarkedForDisposal: isDisposal,
//     })
//   } catch (error) {
//     console.error("Complete maintenance error:", error)
//     const message = error instanceof Error ? error.message : "An error occurred while completing maintenance"
//     return NextResponse.json({ error: message }, { status: 500 })
//   }
// }



import { NextResponse } from "next/server"
import { getCurrentUser, logActivity } from "@/lib/auth"
import { query, queryOne } from "@/lib/db"
import { notifyUser } from "@/lib/notifications"

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser()

    if (!user || (user.role !== "admin" && user.role !== "custodian" && user.role !== "department_head")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const contentType = request.headers.get("content-type") || ""
    let body: any = {}

    if (contentType.includes("application/json")) {
      body = await request.json()
    } else {
      try {
        const text = await request.text()
        body = text ? JSON.parse(text) : {}
      } catch (e) {
        body = {}
      }
    }

    const idCandidate = body?.id ?? body?.scheduleId ?? body?.schedule_id
    const isDisposal = body?.isDisposal ?? false

    console.log(
      `Complete maintenance called by user ${user?.id} (role=${user?.role}) for schedule_id=${idCandidate}, isDisposal=${isDisposal}`,
    )

    const scheduleId = Number(idCandidate)
    if (!scheduleId || Number.isNaN(scheduleId)) {
      console.error(`Invalid schedule id provided: ${idCandidate}`)
      return NextResponse.json({ error: `Invalid schedule id: ${idCandidate}` }, { status: 400 })
    }

    // Fetch the maintenance schedule details
    const schedule = await queryOne<any>(
      `SELECT ms.id, ms.asset_id, ms.assigned_to, ms.created_by, a.name as asset_name
       FROM maintenance_schedules ms
       LEFT JOIN assets a ON ms.asset_id = a.id
       WHERE ms.id = ?`,
      [scheduleId],
    )

    if (!schedule) {
      return NextResponse.json({ error: "Maintenance schedule not found" }, { status: 404 })
    }

    // Update maintenance schedule status to completed
    const completedDate = new Date().toISOString()
    await query(`UPDATE maintenance_schedules SET status = 'completed', completed_date = ? WHERE id = ?`, [
      completedDate,
      scheduleId,
    ])

    await logActivity(
      user.id,
      "complete_maintenance",
      "maintenance_schedule",
      scheduleId,
      `Completed maintenance for asset ID: ${schedule.asset_id}`,
    )

    if (isDisposal) {
      await query(`UPDATE assets SET status = 'disposed' WHERE id = ?`, [schedule.asset_id])
      console.log(`Asset ID ${schedule.asset_id} marked as disposed`)

      await logActivity(
        user.id,
        "update_asset_status",
        "asset",
        schedule.asset_id,
        `Asset marked for disposal after maintenance completion`,
      )

      // Notify department_head who created the maintenance
      const createdByUser = await queryOne<any>(`SELECT id, role FROM users WHERE id = ?`, [schedule.created_by])

      if (createdByUser && createdByUser.role === "department_head") {
        try {
          const title = "Asset Marked for Disposal"
          const message = `${schedule.asset_name} has been completed and is marked for disposal. Please review and process accordingly.`
          await notifyUser(schedule.created_by, title, message, "disposal", "asset_disposal", schedule.asset_id)
          console.log(`Disposal notification sent to department_head user ${schedule.created_by}`)
        } catch (notifyError) {
          console.error("Failed to notify department head about disposal:", notifyError)
        }
      }
    } else {
      await query(`UPDATE assets SET status = 'available' WHERE id = ?`, [schedule.asset_id])

      await logActivity(
        user.id,
        "update_asset_status",
        "asset",
        schedule.asset_id,
        `Asset status updated to available after maintenance completion`,
      )

      const createdByUser = await queryOne<any>(`SELECT id, role FROM users WHERE id = ?`, [schedule.created_by])

      if (createdByUser && createdByUser.role === "department_head") {
        try {
          const title = "Maintenance Completed"
          const message = `Maintenance for ${schedule.asset_name} has been completed and is back in available status. Asset is ready for operations.`
          await notifyUser(
            schedule.created_by,
            title,
            message,
            "maintenance_completed",
            "maintenance_completion",
            schedule.asset_id,
          )
          console.log(`Maintenance completion notification sent to department_head user ${schedule.created_by}`)
        } catch (notifyError) {
          console.error("Failed to notify department head about maintenance completion:", notifyError)
        }
      }
    }

    try {
      await query(
        `UPDATE notifications SET resolved = 1, resolved_at = NOW() WHERE reference_type = 'maintenance' AND reference_id = ? AND resolved = 0`,
        [scheduleId],
      )
    } catch (notifError) {
      console.warn("Failed to resolve notifications:", notifError)
    }

    return NextResponse.json({
      success: true,
      completedDate,
      assetMarkedForDisposal: isDisposal,
    })
  } catch (error) {
    console.error("Complete maintenance error:", error)
    const message = error instanceof Error ? error.message : "An error occurred while completing maintenance"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
