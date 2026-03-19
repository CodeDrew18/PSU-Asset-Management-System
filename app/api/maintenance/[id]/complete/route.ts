import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
// dynamic import of completeMaintenanceById is performed inside the handler to ensure resolution at runtime and avoid 'not defined' errors

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser()
    if (!user || (user.role !== "admin" && user.role !== "department_head" && user.role !== "custodian")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const { id } = params
    console.log(`[v0] Complete maintenance called by user ${user?.id} (role=${user?.role}) for schedule_id=${id}`)
    console.log(`[v0] Request URL: ${request.url}, raw id type: ${typeof id}`)

    const scheduleId = parseInt(String(id), 10)
    if (Number.isNaN(scheduleId)) {
      console.error(`[v0] Invalid schedule id provided in URL: ${id} (type=${typeof id}).`)
      // Log more request info to help track down callers sending 'undefined'
      try {
        console.log('[v0] Request headers:', Object.fromEntries(request.headers))
        const bodyText = await request.text()
        console.log('[v0] Request body (raw):', bodyText)
      } catch (e) {
        console.warn('[v0] Could not read request body for debug')
      }

      return NextResponse.json({ error: `Invalid schedule id: ${id}` }, { status: 400 })
    }

    // Import helper dynamically and validate
    let completeMaintenanceByIdFn: any
    try {
      const mod = await import('@/lib/maintenance')
      completeMaintenanceByIdFn = mod?.completeMaintenanceById
      if (typeof completeMaintenanceByIdFn !== 'function') {
        console.error('[v0] completeMaintenanceById not found on imported module:', Object.keys(mod || {}))
        return NextResponse.json({ error: 'server_error' }, { status: 500 })
      }
    } catch (impErr) {
      console.error('[v0] Failed to import maintenance helper', impErr)
      return NextResponse.json({ error: 'server_error' }, { status: 500 })
    }

    const result = await completeMaintenanceByIdFn(scheduleId, user)
    return NextResponse.json(result) 
  } catch (error) {
    console.error("[v0] Complete maintenance error:", error)
    const message = error instanceof Error ? error.message : "An error occurred while completing maintenance"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
