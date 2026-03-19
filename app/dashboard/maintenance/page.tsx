// // // "use client"

// // // import { useEffect, useState } from "react"
// // // import { Plus, Calendar } from "lucide-react"
// // // import { Button } from "@/components/ui/button"
// // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// // // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// // // import { Badge } from "@/components/ui/badge"
// // // import { ScheduleMaintenanceDialog } from "@/components/schedule-maintenance-dialog"
// // // import { useAuth } from "@/components/auth-provider"
// // // import { useToast } from "@/hooks/use-toast"

// // // const priorityColors: Record<string, string> = {
// // //   low: "bg-gray-500/10 text-gray-700 border-gray-300",
// // //   medium: "bg-blue-500/10 text-blue-700 border-blue-300",
// // //   high: "bg-orange-500/10 text-orange-700 border-orange-300",
// // //   urgent: "bg-red-500/10 text-red-700 border-red-300",
// // // }

// // // const statusColors: Record<string, string> = {
// // //   scheduled: "bg-blue-500/10 text-blue-700 border-blue-300",
// // //   in_progress: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
// // //   completed: "bg-green-500/10 text-green-700 border-green-300",
// // //   cancelled: "bg-red-500/10 text-red-700 border-red-300",
// // // }

// // // export default function MaintenancePage() {
// // //   const { user } = useAuth()
// // //   const { toast } = useToast()
// // //   const [schedules, setSchedules] = useState<any[]>([])
// // //   const [loading, setLoading] = useState(true)
// // //   const [dialogOpen, setDialogOpen] = useState(false)
// // //   const [markingId, setMarkingId] = useState<number | null>(null)

// // //   // Only admins and department heads can create new maintenance schedules
// // //   const canSchedule = user && (user.role === "admin" || user.role === "department_head")

// // //   useEffect(() => {
// // //     fetchMaintenanceSchedules()

// // //     // Also refresh schedules when other parts of the app signal updates
// // //     const handler = () => fetchMaintenanceSchedules()
// // //     window.addEventListener('maintenance:updated', handler as EventListener)
// // //     return () => window.removeEventListener('maintenance:updated', handler as EventListener)
// // //   }, [])

// // //   const fetchMaintenanceSchedules = async () => {
// // //     try {
// // //       const response = await fetch("/api/maintenance")
// // //       const data = await response.json()
// // //       console.log("[v0] Fetched schedules:", data.schedules)
// // //       const normalized = (data.schedules || []).map((s: any) => ({ ...s, id: s.id ?? s.ID ?? s.maintenance_schedule_id ?? s.schedule_id }))
// // //       // Only show 'open' schedules (scheduled or in_progress) on the maintenance page
// // //       const open = normalized.filter((s: any) => s.status === "scheduled" || s.status === "in_progress")
// // //       setSchedules(open)
// // //     } catch (error) {
// // //       console.error("[v0] Failed to fetch maintenance schedules:", error)
// // //       toast({ title: "Error", description: "Failed to load maintenance schedules", variant: "destructive" })
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }

// // //   return (
// // //     <div className="space-y-6">
// // //       <div className="flex items-center justify-between">
// // //         <div>
// // //           <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
// // //           <p className="text-muted-foreground">Manage preventive and corrective maintenance schedules</p>
// // //         </div>
// // //         {canSchedule && (
// // //           <Button onClick={() => setDialogOpen(true)}>
// // //             <Plus className="mr-2 h-4 w-4" />
// // //             Schedule Maintenance
// // //           </Button>
// // //         )}
// // //       </div>

// // //       <Card>
// // //         <CardHeader>
// // //           <CardTitle>Maintenance Schedule</CardTitle>
// // //           <CardDescription>{schedules.length} scheduled maintenance tasks</CardDescription>
// // //         </CardHeader>
// // //         <CardContent>
// // //           <Table>
// // //             <TableHeader>
// // //               <TableRow>
// // //                 <TableHead>Asset</TableHead>
// // //                 <TableHead>Type</TableHead>
// // //                 <TableHead>Scheduled Date</TableHead>
// // //                 <TableHead>Priority</TableHead>
// // //                 <TableHead>Status</TableHead>
// // //                 <TableHead>Assigned To</TableHead>
// // //                 {user?.role === "custodian" && <TableHead>Actions</TableHead>}
// // //               </TableRow>
// // //             </TableHeader>
// // //             <TableBody>
// // //               {loading ? (
// // //                 <TableRow>
// // //                   <TableCell colSpan={6} className="text-center py-8">
// // //                     <div className="flex items-center justify-center">
// // //                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
// // //                     </div>
// // //                   </TableCell>
// // //                 </TableRow>
// // //               ) : schedules.length === 0 ? (
// // //                 <TableRow>
// // //                   <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
// // //                     No maintenance schedules found
// // //                   </TableCell>
// // //                 </TableRow>
// // //               ) : (
// // //                 schedules.map((schedule) => {
// // //                   // Compute date flags and permissions up-front
// // //                   const schedDt = new Date(schedule.scheduled_date)
// // //                   const scheduledLocalYMD = `${schedDt.getFullYear()}-${schedDt.getMonth() + 1}-${schedDt.getDate()}`
// // //                   const now = new Date()
// // //                   const todayLocalYMD = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
// // //                   const isScheduledToday = scheduledLocalYMD === todayLocalYMD

// // //                   const scheduleIdResolved = schedule.id ?? schedule.ID ?? schedule.maintenance_schedule_id ?? schedule.schedule_id ?? null
// // //                   const scheduleIdNum = scheduleIdResolved ? Number(scheduleIdResolved) : null

// // //                   const statusOk = schedule.status === "scheduled" || schedule.status === "in_progress"
// // //                   // Only custodians (assigned to this task) can mark it done per request
// // //                   const isCustodianAssigned = user && user.role === "custodian" && String(user.id) === String(schedule.assigned_to)
// // //                   const canMarkDone = isScheduledToday && statusOk && isCustodianAssigned && scheduleIdNum !== null && !Number.isNaN(scheduleIdNum)

// // //                   // Debug log to help diagnose why Mark Done may not show
// // //                   console.log('[v0] schedule debug', { id: scheduleIdNum, scheduled: schedule.scheduled_date, scheduledLocalYMD: scheduledLocalYMD ?? '(n/a)', isScheduledToday, status: schedule.status, assigned_to: schedule.assigned_to, assigned_to_name: schedule.assigned_to_name, isCustodianAssigned, canMarkDone, user: user?.id })

// // //                   return (
// // //                     <TableRow key={schedule.id ?? schedule.ID ?? schedule.maintenance_schedule_id ?? schedule.schedule_id}>
// // //                       <TableCell>
// // //                         <div>
// // //                           <p className="font-medium">{schedule.asset_name}</p>
// // //                           <p className="text-xs text-muted-foreground font-mono">{schedule.asset_code}</p>
// // //                         </div>
// // //                       </TableCell>
// // //                               <TableCell className="text-sm text-muted-foreground">
// // //                               {schedule.description || "-"} {/* New cell for description */}
// // //                             </TableCell>
// // //                       <TableCell className="capitalize">{schedule.maintenance_type}</TableCell>
// // //                       <TableCell>
// // //                         <div className="flex items-center gap-2">
// // //                           <Calendar className="h-4 w-4 text-muted-foreground" />
// // //                           {isScheduledToday ? (
// // //                             <>
// // //                               <Badge variant="secondary" className="text-xs">Today</Badge>
// // //                             </>
// // //                           ) : (
// // //                             <span>{new Date(schedule.scheduled_date).toLocaleDateString()}</span>
// // //                           )}
// // //                         </div>
// // //                       </TableCell>
// // //                       <TableCell>
// // //                         <Badge variant="outline" className={priorityColors[schedule.priority]}>
// // //                           {schedule.priority}
// // //                         </Badge>
// // //                       </TableCell>
// // //                       <TableCell>
// // //                         <Badge variant="outline" className={statusColors[schedule.status]}>
// // //                           {schedule.status.replace("_", " ")}
// // //                         </Badge>
// // //                       </TableCell>
// // //                       <TableCell>{schedule.assigned_to_name || "Unassigned"}</TableCell>
// // //                       {user?.role === "custodian" ? (
// // //                         <TableCell>
// // //                           {/* Show "Mark Done" in the Actions column when permitted */}
// // //                           {(() => {
// // //                             // Ensure id is a positive integer
// // //                             if (!Number.isInteger(scheduleIdNum) || scheduleIdNum <= 0) return <span className="text-muted-foreground">—</span>

// // //                             return (
// // //                               <Button
// // //                                 variant="outline"
// // //                                 size="sm"
// // //                                 disabled={markingId === Number(scheduleIdNum)}
// // //                                 onClick={async () => {
// // //                                   try {
// // //                                     if (!Number.isInteger(scheduleIdNum) || scheduleIdNum <= 0) {
// // //                                       toast({ title: "Error", description: "Invalid schedule id for this entry", variant: "destructive" })
// // //                                       return
// // //                                     }

// // //                                     console.log('[v0] Mark Done click', { scheduleIdNum, schedule })
// // //                                     setMarkingId(Number(scheduleIdNum))

// // //                                     // Use JSON endpoint to avoid path interpolation issues
// // //                                     const response = await fetch(`/api/maintenance/complete`, {
// // //                                       method: "POST",
// // //                                       headers: { "Content-Type": "application/json" },
// // //                                       body: JSON.stringify({ id: scheduleIdNum }),
// // //                                     })

// // //                                     // Attempt to parse JSON safely
// // //                                     let data: any = null
// // //                                     try {
// // //                                       data = await response.json()
// // //                                     } catch (parseErr) {
// // //                                       const text = await response.text()
// // //                                       throw new Error(text || "Failed to parse server response")
// // //                                     }

// // //                                     if (!response.ok) throw new Error(data.error || "Failed to mark done")

// // //                                     // refresh schedules
// // //                                     await fetchMaintenanceSchedules()
// // //                                     // notify other pages (dashboard) to refresh
// // //                                     try {
// // //                                       window.dispatchEvent(new CustomEvent("maintenance:updated", { detail: { id: scheduleIdNum } }))
// // //                                     } catch (e) {
// // //                                       console.warn('[v0] Failed to dispatch maintenance:updated event', e)
// // //                                     }

// // //                                     // log result for debugging
// // //                                     console.log('[v0] Complete response', data)

// // //                                     // show success toast (include completion timestamp if returned)
// // //                                     const completedDateStr = data?.completedDate ? new Date(data.completedDate).toLocaleString() : null
// // //                                     const desc = completedDateStr
// // //                                       ? `Marked maintenance for ${schedule.asset_name} as completed on ${completedDateStr}.`
// // //                                       : `Marked maintenance for ${schedule.asset_name} as completed.`

// // //                                     toast({ title: "Maintenance completed", description: desc })
// // //                                   } catch (error) {
// // //                                     console.error("[v0] Mark done error:", error)
// // //                                     toast({ title: "Error", description: (error as any).message || "Failed to mark maintenance as done", variant: "destructive" })
// // //                                   } finally {
// // //                                     setMarkingId(null)
// // //                                   }
// // //                                 }}
// // //                               >
// // //                                 {markingId === Number(scheduleIdNum) ? "Marking..." : "Mark Done"}
// // //                               </Button>
// // //                             )
// // //                           })()}
// // //                         </TableCell>
// // //                       ) : null}
// // //                     </TableRow>
// // //                   )
// // //                 })
// // //               )}
// // //             </TableBody>
// // //           </Table>
// // //         </CardContent>
// // //       </Card>

// // //       <ScheduleMaintenanceDialog open={dialogOpen} onOpenChange={setDialogOpen} onSuccess={fetchMaintenanceSchedules} />
// // //     </div>
// // //   )
// // // }



// // "use client"

// // import { useEffect, useState } from "react"
// // import { Plus, Calendar } from "lucide-react"
// // import { Button } from "@/components/ui/button"
// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// // import { Badge } from "@/components/ui/badge"
// // import { ScheduleMaintenanceDialog } from "@/components/schedule-maintenance-dialog"
// // import { useAuth } from "@/components/auth-provider"
// // import { useToast } from "@/hooks/use-toast"

// // const priorityColors: Record<string, string> = {
// //   low: "bg-gray-500/10 text-gray-700 border-gray-300",
// //   medium: "bg-blue-500/10 text-blue-700 border-blue-300",
// //   high: "bg-orange-500/10 text-orange-700 border-orange-300",
// //   urgent: "bg-red-500/10 text-red-700 border-red-300",
// // }

// // const statusColors: Record<string, string> = {
// //   scheduled: "bg-blue-500/10 text-blue-700 border-blue-300",
// //   in_progress: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
// //   completed: "bg-green-500/10 text-green-700 border-green-300",
// //   cancelled: "bg-red-500/10 text-red-700 border-red-300",
// // }

// // export default function MaintenancePage() {
// //   const { user } = useAuth()
// //   const { toast } = useToast()
// //   const [schedules, setSchedules] = useState<any[]>([])
// //   const [loading, setLoading] = useState(true)
// //   const [dialogOpen, setDialogOpen] = useState(false)
// //   const [markingId, setMarkingId] = useState<number | null>(null)

// //   const canSchedule = user && (user.role === "admin" || user.role === "department_head")

// //   useEffect(() => {
// //     fetchMaintenanceSchedules()

// //     const handler = () => fetchMaintenanceSchedules()
// //     window.addEventListener('maintenance:updated', handler as EventListener)
// //     return () => window.removeEventListener('maintenance:updated', handler as EventListener)
// //   }, [])

// //   const fetchMaintenanceSchedules = async () => {
// //     try {
// //       const response = await fetch("/api/maintenance")
// //       const data = await response.json()
// //       const normalized = (data.schedules || []).map((s: any) => ({ ...s, id: s.id ?? s.schedule_id }))
// //       const open = normalized.filter((s: any) => s.status === "scheduled" || s.status === "in_progress")
// //       setSchedules(open)
// //     } catch (error) {
// //       console.error("[v0] Failed to fetch maintenance schedules:", error)
// //       toast({ title: "Error", description: "Failed to load maintenance schedules", variant: "destructive" })
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <div className="space-y-6">
// //       <div className="flex items-center justify-between">
// //         <div>
// //           <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
// //           <p className="text-muted-foreground">Manage preventive and corrective maintenance schedules</p>
// //         </div>
// //         {canSchedule && (
// //           <Button onClick={() => setDialogOpen(true)}>
// //             <Plus className="mr-2 h-4 w-4" />
// //             Schedule Maintenance
// //           </Button>
// //         )}
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle>Maintenance Schedule</CardTitle>
// //           <CardDescription>{schedules.length} scheduled maintenance tasks</CardDescription>
// //         </CardHeader>
// //         <CardContent>
// //           <Table>
// //             <TableHeader>
// //               <TableRow>
// //                 <TableHead>Asset</TableHead>
// //                 <TableHead>Task Needed</TableHead>
// //                 <TableHead>Type</TableHead>
// //                 <TableHead>Scheduled Date</TableHead>
// //                 <TableHead>Priority</TableHead>
// //                 <TableHead>Status</TableHead>
// //                 <TableHead>Assigned To</TableHead>
// //                 {user?.role === "custodian" && <TableHead>Actions</TableHead>}
// //               </TableRow>
// //             </TableHeader>
// //             <TableBody>
// //               {loading ? (
// //                 <TableRow>
// //                   <TableCell colSpan={8} className="text-center py-8">
// //                     <div className="flex items-center justify-center">
// //                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
// //                     </div>
// //                   </TableCell>
// //                 </TableRow>
// //               ) : schedules.length === 0 ? (
// //                 <TableRow>
// //                   <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
// //                     No maintenance schedules found
// //                   </TableCell>
// //                 </TableRow>
// //               ) : (
// //                 schedules.map((schedule) => {
// //                   const schedDt = new Date(schedule.scheduled_date)
// //                   const scheduledLocalYMD = `${schedDt.getFullYear()}-${schedDt.getMonth() + 1}-${schedDt.getDate()}`
// //                   const now = new Date()
// //                   const todayLocalYMD = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
// //                   const isScheduledToday = scheduledLocalYMD === todayLocalYMD

// //                   const scheduleIdNum = schedule.id ? Number(schedule.id) : null

// //                   const statusOk = schedule.status === "scheduled" || schedule.status === "in_progress"
// //                   const isCustodianAssigned = user && user.role === "custodian" && String(user.id) === String(schedule.assigned_to)
// //                   const canMarkDone = isScheduledToday && statusOk && isCustodianAssigned && scheduleIdNum !== null && !Number.isNaN(scheduleIdNum)

// //                   return (
// //                     <TableRow key={schedule.id}>
// //                       <TableCell>
// //                         <div>
// //                           <p className="font-medium">{schedule.asset_name}</p>
// //                           <p className="text-xs text-muted-foreground font-mono">{schedule.asset_code}</p>
// //                         </div>
// //                       </TableCell>
// //                       <TableCell className="text-sm text-muted-foreground break-words whitespace-pre-wrap">{schedule.description || "-"}</TableCell>
// //                       <TableCell className="capitalize">{schedule.maintenance_type}</TableCell>
// //                       <TableCell>
// //                         <div className="flex items-center gap-2">
// //                           <Calendar className="h-4 w-4 text-muted-foreground" />
// //                           {isScheduledToday ? (
// //                             <Badge variant="secondary" className="text-xs">Today</Badge>
// //                           ) : (
// //                             <span>{schedDt.toLocaleDateString()}</span>
// //                           )}
// //                         </div>
// //                       </TableCell>
// //                       <TableCell>
// //                         <Badge variant="outline" className={priorityColors[schedule.priority]}>
// //                           {schedule.priority}
// //                         </Badge>
// //                       </TableCell>
// //                       <TableCell>
// //                         <Badge variant="outline" className={statusColors[schedule.status]}>
// //                           {schedule.status.replace("_", " ")}
// //                         </Badge>
// //                       </TableCell>
// //                       <TableCell>{schedule.assigned_to_name || "Unassigned"}</TableCell>
// //                       {user?.role === "custodian" && (
// //                         <TableCell>
// //                           {canMarkDone ? (
// //                             <Button
// //                               variant="outline"
// //                               size="sm"
// //                               disabled={markingId === scheduleIdNum}
// //                               onClick={async () => {
// //                                 try {
// //                                   setMarkingId(scheduleIdNum)
// //                                   const res = await fetch("/api/maintenance/complete", {
// //                                     method: "POST",
// //                                     headers: { "Content-Type": "application/json" },
// //                                     body: JSON.stringify({ id: scheduleIdNum }),
// //                                   })
// //                                   const data = await res.json()
// //                                   if (!res.ok) throw new Error(data.error || "Failed to mark done")
// //                                   await fetchMaintenanceSchedules()
// //                                   window.dispatchEvent(new CustomEvent("maintenance:updated", { detail: { id: scheduleIdNum } }))
// //                                   toast({ title: "Maintenance completed", description: `Marked maintenance for ${schedule.asset_name} as completed.` })
// //                                 } catch (error) {
// //                                   console.error("[v0] Mark done error:", error)
// //                                   toast({ title: "Error", description: (error as any).message || "Failed to mark maintenance as done", variant: "destructive" })
// //                                 } finally {
// //                                   setMarkingId(null)
// //                                 }
// //                               }}
// //                             >
// //                               {markingId === scheduleIdNum ? "Marking..." : "Mark Done"}
// //                             </Button>
// //                           ) : (
// //                             <span className="text-muted-foreground">—</span>
// //                           )}
// //                         </TableCell>
// //                       )}
// //                     </TableRow>
// //                   )
// //                 })
// //               )}
// //             </TableBody>
// //           </Table>
// //         </CardContent>
// //       </Card>

// //       <ScheduleMaintenanceDialog open={dialogOpen} onOpenChange={setDialogOpen} onSuccess={fetchMaintenanceSchedules} />
// //     </div>
// //   )
// // }




// "use client"

// import { useEffect, useState } from "react"
// import { Plus, Calendar } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { ScheduleMaintenanceDialog } from "@/components/schedule-maintenance-dialog"
// import { DisposalConfirmationDialog } from "@/components/disposal-confirmation-dialog"
// import { useAuth } from "@/components/auth-provider"
// import { useToast } from "@/hooks/use-toast"

// const priorityColors: Record<string, string> = {
//   low: "bg-gray-500/10 text-gray-700 border-gray-300",
//   medium: "bg-blue-500/10 text-blue-700 border-blue-300",
//   high: "bg-orange-500/10 text-orange-700 border-orange-300",
//   urgent: "bg-red-500/10 text-red-700 border-red-300",
// }

// const statusColors: Record<string, string> = {
//   scheduled: "bg-blue-500/10 text-blue-700 border-blue-300",
//   in_progress: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
//   completed: "bg-green-500/10 text-green-700 border-green-300",
//   cancelled: "bg-red-500/10 text-red-700 border-red-300",
// }

// export default function MaintenancePage() {
//   const { user } = useAuth()
//   const { toast } = useToast()
//   const [schedules, setSchedules] = useState<any[]>([])
//   const [loading, setLoading] = useState(true)
//   const [dialogOpen, setDialogOpen] = useState(false)
//   const [markingId, setMarkingId] = useState<number | null>(null)
//   const [disposalDialogOpen, setDisposalDialogOpen] = useState(false)
//   const [pendingDisposal, setPendingDisposal] = useState<{
//     scheduleId: number
//     assetName: string
//     isDisposal: boolean
//   } | null>(null)

//   const canSchedule = user && (user.role === "admin" || user.role === "department_head")

//   useEffect(() => {
//     fetchMaintenanceSchedules()

//     const handler = () => fetchMaintenanceSchedules()
//     window.addEventListener("maintenance:updated", handler as EventListener)
//     return () => window.removeEventListener("maintenance:updated", handler as EventListener)
//   }, [])

//   const fetchMaintenanceSchedules = async () => {
//     try {
//       const response = await fetch("/api/maintenance")
//       const data = await response.json()
//       const normalized = (data.schedules || []).map((s: any) => ({ ...s, id: s.id ?? s.schedule_id }))
//       const open = normalized.filter((s: any) => s.status === "scheduled" || s.status === "in_progress")
//       setSchedules(open)
//     } catch (error) {
//       console.error("[v0] Failed to fetch maintenance schedules:", error)
//       toast({ title: "Error", description: "Failed to load maintenance schedules", variant: "destructive" })
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleMarkDoneClick = (scheduleId: number, assetName: string) => {
//     setPendingDisposal({ scheduleId, assetName, isDisposal: false })
//     setDisposalDialogOpen(true)
//   }

//   const handleCompleteMaintenanceClick = async (isDisposal: boolean) => {
//     if (!pendingDisposal) return

//     try {
//       setMarkingId(pendingDisposal.scheduleId)
//       const res = await fetch("/api/maintenance/complete", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           id: pendingDisposal.scheduleId,
//           isDisposal: isDisposal,
//         }),
//       })

//       const data = await res.json()
//       if (!res.ok) throw new Error(data.error || "Failed to mark done")

//       await fetchMaintenanceSchedules()
//       window.dispatchEvent(new CustomEvent("maintenance:updated", { detail: { id: pendingDisposal.scheduleId } }))

//       const message = isDisposal
//         ? `Maintenance for ${pendingDisposal.assetName} marked as completed. Disposal notification sent to department head.`
//         : `Marked maintenance for ${pendingDisposal.assetName} as completed.`

//       toast({ title: "Maintenance completed", description: message })
//     } catch (error) {
//       console.error("[v0] Mark done error:", error)
//       toast({
//         title: "Error",
//         description: (error as any).message || "Failed to mark maintenance as done",
//         variant: "destructive",
//       })
//     } finally {
//       setMarkingId(null)
//       setDisposalDialogOpen(false)
//       setPendingDisposal(null)
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
//           <p className="text-muted-foreground">Manage preventive and corrective maintenance schedules</p>
//         </div>
//         {canSchedule && (
//           <Button onClick={() => setDialogOpen(true)}>
//             <Plus className="mr-2 h-4 w-4" />
//             Schedule Maintenance
//           </Button>
//         )}
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Maintenance Schedule</CardTitle>
//           <CardDescription>{schedules.length} scheduled maintenance tasks</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>Asset</TableHead>
//                 <TableHead>Task Needed</TableHead>
//                 <TableHead>Type</TableHead>
//                 <TableHead>Scheduled Date</TableHead>
//                 <TableHead>Priority</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Assigned To</TableHead>
//                 {user?.role === "custodian" && <TableHead>Actions</TableHead>}
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {loading ? (
//                 <TableRow>
//                   <TableCell colSpan={8} className="text-center py-8">
//                     <div className="flex items-center justify-center">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ) : schedules.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
//                     No maintenance schedules found
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 schedules.map((schedule) => {
//                   const schedDt = new Date(schedule.scheduled_date)
//                   const scheduledLocalYMD = `${schedDt.getFullYear()}-${schedDt.getMonth() + 1}-${schedDt.getDate()}`
//                   const now = new Date()
//                   const todayLocalYMD = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
//                   const isScheduledToday = scheduledLocalYMD === todayLocalYMD

//                   const scheduleIdNum = schedule.id ? Number(schedule.id) : null

//                   const statusOk = schedule.status === "scheduled" || schedule.status === "in_progress"
//                   const isCustodianAssigned =
//                     user && user.role === "custodian" && String(user.id) === String(schedule.assigned_to)
//                   const canMarkDone =
//                     isScheduledToday &&
//                     statusOk &&
//                     isCustodianAssigned &&
//                     scheduleIdNum !== null &&
//                     !Number.isNaN(scheduleIdNum)

//                   return (
//                     <TableRow key={schedule.id}>
//                       <TableCell>
//                         <div>
//                           <p className="font-medium">{schedule.asset_name}</p>
//                           <p className="text-xs text-muted-foreground font-mono">{schedule.asset_code}</p>
//                         </div>
//                       </TableCell>
//                       <TableCell className="text-sm text-muted-foreground break-words whitespace-pre-wrap">
//                         {schedule.description || "-"}
//                       </TableCell>
//                       <TableCell className="capitalize">{schedule.maintenance_type}</TableCell>
//                       <TableCell>
//                         <div className="flex items-center gap-2">
//                           <Calendar className="h-4 w-4 text-muted-foreground" />
//                           {isScheduledToday ? (
//                             <Badge variant="secondary" className="text-xs">
//                               Today
//                             </Badge>
//                           ) : (
//                             <span>{schedDt.toLocaleDateString()}</span>
//                           )}
//                         </div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant="outline" className={priorityColors[schedule.priority]}>
//                           {schedule.priority}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>
//                         <Badge variant="outline" className={statusColors[schedule.status]}>
//                           {schedule.status.replace("_", " ")}
//                         </Badge>
//                       </TableCell>
//                       <TableCell>{schedule.assigned_to_name || "Unassigned"}</TableCell>
//                       {user?.role === "custodian" && (
//                         <TableCell>
//                           {canMarkDone ? (
//                             <Button
//                               variant="outline"
//                               size="sm"
//                               disabled={markingId === scheduleIdNum}
//                               onClick={() => handleMarkDoneClick(scheduleIdNum!, schedule.asset_name)}
//                             >
//                               {markingId === scheduleIdNum ? "Marking..." : "Mark Done"}
//                             </Button>
//                           ) : (
//                             <span className="text-muted-foreground">—</span>
//                           )}
//                         </TableCell>
//                       )}
//                     </TableRow>
//                   )
//                 })
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       <ScheduleMaintenanceDialog open={dialogOpen} onOpenChange={setDialogOpen} onSuccess={fetchMaintenanceSchedules} />

//       <DisposalConfirmationDialog
//         open={disposalDialogOpen}
//         assetName={pendingDisposal?.assetName || ""}
//         onConfirm={() => handleCompleteMaintenanceClick(true)}
//         onCancel={() => handleCompleteMaintenanceClick(false)}
//         isLoading={markingId !== null}
//       />
//     </div>
//   )
// }



"use client"

import { useEffect, useState } from "react"
import { Plus, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ScheduleMaintenanceDialog } from "@/components/schedule-maintenance-dialog"
import { DisposalConfirmationDialog } from "@/components/disposal-confirmation-dialog"
import { useAuth } from "@/components/auth-provider"
import { useToast } from "@/hooks/use-toast"

const priorityColors: Record<string, string> = {
  low: "bg-gray-500/10 text-gray-700 border-gray-300",
  medium: "bg-blue-500/10 text-blue-700 border-blue-300",
  high: "bg-orange-500/10 text-orange-700 border-orange-300",
  urgent: "bg-red-500/10 text-red-700 border-red-300",
}

const statusColors: Record<string, string> = {
  scheduled: "bg-blue-500/10 text-blue-700 border-blue-300",
  in_progress: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
  completed: "bg-green-500/10 text-green-700 border-green-300",
  cancelled: "bg-red-500/10 text-red-700 border-red-300",
  disposal: "bg-purple-500/10 text-purple-700 border-purple-300",
}

export default function MaintenancePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [schedules, setSchedules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [markingId, setMarkingId] = useState<number | null>(null)
  const [disposalDialogOpen, setDisposalDialogOpen] = useState(false)
  const [pendingDisposal, setPendingDisposal] = useState<{
    scheduleId: number
    assetName: string
  } | null>(null)

  const canSchedule = user && (user.role === "admin" || user.role === "department_head")

  useEffect(() => {
    fetchMaintenanceSchedules()

    const handler = () => fetchMaintenanceSchedules()
    window.addEventListener("maintenance:updated", handler as EventListener)
    return () => window.removeEventListener("maintenance:updated", handler as EventListener)
  }, [])

  const fetchMaintenanceSchedules = async () => {
    try {
      const response = await fetch("/api/maintenance")
      const data = await response.json()
      const normalized = (data.schedules || []).map((s: any) => ({ ...s, id: s.id ?? s.schedule_id }))
      const open = normalized.filter((s: any) => s.status === "scheduled" || s.status === "in_progress")
      setSchedules(open)
    } catch (error) {
      console.error("[v0] Failed to fetch maintenance schedules:", error)
      toast({ title: "Error", description: "Failed to load maintenance schedules", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  const handleMarkDoneClick = (scheduleId: number, assetName: string) => {
    setPendingDisposal({ scheduleId, assetName })
    setDisposalDialogOpen(true)
  }

  const handleDisposalConfirm = async (isDisposal: boolean) => {
    if (!pendingDisposal) return

    try {
      setMarkingId(pendingDisposal.scheduleId)
      const res = await fetch("/api/maintenance/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: pendingDisposal.scheduleId,
          isDisposal: isDisposal,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to mark done")

      await fetchMaintenanceSchedules()
      window.dispatchEvent(new CustomEvent("maintenance:updated", { detail: { id: pendingDisposal.scheduleId } }))

      const message = isDisposal
        ? `${pendingDisposal.assetName} marked for disposal. Department head has been notified.`
        : `Maintenance for ${pendingDisposal.assetName} completed. Department head has been notified.`

      toast({ title: "Success", description: message })
    } catch (error) {
      console.error("[v0] Mark done error:", error)
      toast({
        title: "Error",
        description: (error as any).message || "Failed to mark maintenance as done",
        variant: "destructive",
      })
    } finally {
      setMarkingId(null)
      setDisposalDialogOpen(false)
      setPendingDisposal(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-muted-foreground">Manage preventive and corrective maintenance schedules</p>
        </div>
        {canSchedule && (
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Schedule Maintenance
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Maintenance Schedule</CardTitle>
          <CardDescription>{schedules.length} scheduled maintenance tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Task Needed</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                {user?.role === "custodian" && <TableHead>Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  </TableCell>
                </TableRow>
              ) : schedules.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No maintenance schedules found
                  </TableCell>
                </TableRow>
              ) : (
                schedules.map((schedule) => {
                  const schedDt = new Date(schedule.scheduled_date)
                  const scheduledLocalYMD = `${schedDt.getFullYear()}-${schedDt.getMonth() + 1}-${schedDt.getDate()}`
                  const now = new Date()
                  const todayLocalYMD = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
                  const isScheduledToday = scheduledLocalYMD === todayLocalYMD

                  const scheduleIdNum = schedule.id ? Number(schedule.id) : null

                  const statusOk = schedule.status === "scheduled" || schedule.status === "in_progress"
                  const isCustodianAssigned =
                    user && user.role === "custodian" && String(user.id) === String(schedule.assigned_to)
                  const canMarkDone =
                    isScheduledToday &&
                    statusOk &&
                    isCustodianAssigned &&
                    scheduleIdNum !== null &&
                    !Number.isNaN(scheduleIdNum)

                  return (
                    <TableRow key={schedule.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{schedule.asset_name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{schedule.asset_code}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground break-words whitespace-pre-wrap">
                        {schedule.description || "-"}
                      </TableCell>
                      <TableCell className="capitalize">{schedule.maintenance_type}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          {isScheduledToday ? (
                            <Badge variant="secondary" className="text-xs">
                              Today
                            </Badge>
                          ) : (
                            <span>{schedDt.toLocaleDateString()}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={priorityColors[schedule.priority]}>
                          {schedule.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statusColors[schedule.status]}>
                          {schedule.status.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>{schedule.assigned_to_name || "Unassigned"}</TableCell>
                      {user?.role === "custodian" && (
                        <TableCell>
                          {canMarkDone ? (
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={markingId === scheduleIdNum}
                              onClick={() => handleMarkDoneClick(scheduleIdNum!, schedule.asset_name)}
                            >
                              {markingId === scheduleIdNum ? "Marking..." : "Mark Done"}
                            </Button>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      )}
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ScheduleMaintenanceDialog open={dialogOpen} onOpenChange={setDialogOpen} onSuccess={fetchMaintenanceSchedules} />

      <DisposalConfirmationDialog
        open={disposalDialogOpen}
        assetName={pendingDisposal?.assetName || ""}
        onConfirm={() => handleDisposalConfirm(true)}
        onCancel={() => handleDisposalConfirm(false)}
        isLoading={markingId !== null}
      />
    </div>
  )
}
