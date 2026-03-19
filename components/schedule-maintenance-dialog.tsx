// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Textarea } from "@/components/ui/textarea"
// import { useToast } from "@/hooks/use-toast"

// interface ScheduleMaintenanceDialogProps {
//   open: boolean
//   onOpenChange: (open: boolean) => void
//   onSuccess: () => void
// }

// export function ScheduleMaintenanceDialog({ open, onOpenChange, onSuccess }: ScheduleMaintenanceDialogProps) {
//   const { toast } = useToast()
//   const [loading, setLoading] = useState(false)
//   const [assets, setAssets] = useState<any[]>([])
//   const [users, setUsers] = useState<any[]>([])
//   const [formData, setFormData] = useState({
//     asset_id: "",
//     maintenance_type: "preventive",
//     scheduled_date: "",
//     assigned_to: "",
//     priority: "medium",
//     description: "",
//     cost: "",
//     notes: "",
//   })

//   useEffect(() => {
//     if (open) {
//       fetchAssets()
//       fetchUsers()
//     }
//   }, [open])

//   const fetchAssets = async () => {
//     try {
//       const response = await fetch("/api/assets")
//       const data = await response.json()
//       console.log("[v0] Fetched assets:", data.assets?.length)
//       setAssets(data.assets || [])
//     } catch (error) {
//       console.error("[v0] Failed to fetch assets:", error)
//     }
//   }

//   const fetchUsers = async () => {
//     try {
//       const response = await fetch("/api/users?role=custodian")
//       const data = await response.json()
//       console.log("[v0] Fetched custodians for assignment:", data.users?.length, data.users)
//       setUsers(data.users || [])

//       if (!data.users || data.users.length === 0) {
//         toast({
//           title: "No custodians available",
//           description: "There are no active custodians to assign maintenance tasks. Please add custodians first.",
//           variant: "destructive",
//         })
//       }
//     } catch (error) {
//       console.error("[v0] Failed to fetch users:", error)
//       toast({
//         title: "Error loading users",
//         description: "Could not load users for assignment. Please try again.",
//         variant: "destructive",
//       })
//     }
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       const response = await fetch("/api/maintenance", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to schedule maintenance")
//       }

//       toast({
//         title: "Maintenance scheduled",
//         description: "The maintenance task has been successfully scheduled.",
//       })

//       onSuccess()
//       onOpenChange(false)
//       setFormData({
//         asset_id: "",
//         maintenance_type: "preventive",
//         scheduled_date: "",
//         assigned_to: "",
//         priority: "medium",
//         description: "",
//         cost: "",
//         notes: "",
//       })
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to schedule maintenance. Please try again.",
//         variant: "destructive",
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl">
//         <DialogHeader>
//           <DialogTitle>Schedule Maintenance</DialogTitle>
//           <DialogDescription>Create a new maintenance schedule for an asset.</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit}>
//           <div className="grid gap-4 py-4">
//             <div className="space-y-2">
//               <Label htmlFor="asset_id">Asset *</Label>
//               <Select
//                 value={formData.asset_id}
//                 onValueChange={(value) => setFormData({ ...formData, asset_id: value })}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select asset" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {assets.map((asset) => (
//                     <SelectItem key={asset.id} value={asset.id.toString()}>
//                       {asset.asset_code} - {asset.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="maintenance_type">Maintenance Type *</Label>
//                 <Select
//                   value={formData.maintenance_type}
//                   onValueChange={(value) => setFormData({ ...formData, maintenance_type: value })}
//                 >
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="preventive">Preventive</SelectItem>
//                     <SelectItem value="corrective">Corrective</SelectItem>
//                     <SelectItem value="predictive">Predictive</SelectItem>
//                     <SelectItem value="inspection">Inspection</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="priority">Priority *</Label>
//                 <Select
//                   value={formData.priority}
//                   onValueChange={(value) => setFormData({ ...formData, priority: value })}
//                 >
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="low">Low</SelectItem>
//                     <SelectItem value="medium">Medium</SelectItem>
//                     <SelectItem value="high">High</SelectItem>
//                     <SelectItem value="urgent">Urgent</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="scheduled_date">Scheduled Date *</Label>
//                 <Input
//                   id="scheduled_date"
//                   type="date"
//                   required
//                   value={formData.scheduled_date}
//                   onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="assigned_to">Assigned To</Label>
//                 <Select
//                   value={formData.assigned_to}
//                   onValueChange={(value) => setFormData({ ...formData, assigned_to: value })}
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder={users.length === 0 ? "No custodians available" : "Select custodian"} />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {users.length === 0 ? (
//                       <div className="p-2 text-sm text-muted-foreground text-center">No custodians available</div>
//                     ) : (
//                       users.map((user) => (
//                         <SelectItem key={user.id} value={user.id.toString()}>
//                           {user.full_name} ({user.role})
//                         </SelectItem>
//                       ))
//                     )}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="description">Description *</Label>
//               <Textarea
//                 id="description"
//                 required
//                 value={formData.description}
//                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                 placeholder="Describe the maintenance work to be performed..."
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="cost">Estimated Cost (₱)</Label>
//               <Input
//                 id="cost"
//                 type="number"
//                 step="0.01"
//                 value={formData.cost}
//                 onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
//                 placeholder="0.00"
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="notes">Additional Notes</Label>
//               <Textarea
//                 id="notes"
//                 value={formData.notes}
//                 onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                 placeholder="Any additional information..."
//               />
//             </div>
//           </div>
//           <DialogFooter>
//             <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? "Scheduling..." : "Schedule Maintenance"}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }



"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface ScheduleMaintenanceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  userRole: string // admin | department_head | custodian
}

export function ScheduleMaintenanceDialog({
  open,
  onOpenChange,
  onSuccess,
  userRole,
}: ScheduleMaintenanceDialogProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [assets, setAssets] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [formData, setFormData] = useState({
    asset_id: "",
    maintenance_type: "preventive",
    scheduled_date: "",
    assigned_to: "",
    priority: "medium",
    description: "",
    cost: "",
    notes: "",
  })

  useEffect(() => {
    if (open) {
      fetchAssets()
      fetchUsers()
    }
  }, [open])

  // Fetch all assets
  const fetchAssets = async () => {
    try {
      const response = await fetch("/api/assets")
      const data = await response.json()
      setAssets(data.assets || [])
    } catch (error) {
      console.error("Failed to fetch assets:", error)
      toast({ title: "Error", description: "Could not load assets", variant: "destructive" })
    }
  }

  // Fetch custodians based on role
  const fetchUsers = async () => {
    try {
      // Admin sees all custodians, department_head sees only their department
      let url = "/api/users?role=custodian"
      if (userRole === "department_head") url += "&department=true"

      const response = await fetch(url)
      const data = await response.json()
      setUsers(data.users || [])

      if (!data.users || data.users.length === 0) {
        toast({
          title: "No custodians available",
          description:
            "There are no active custodians to assign maintenance tasks. Please add custodians first.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to fetch users:", error)
      toast({
        title: "Error",
        description: "Could not load users for assignment. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/maintenance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error("Failed to schedule maintenance")

      toast({ title: "Maintenance scheduled", description: "Task successfully scheduled." })
      onSuccess()
      onOpenChange(false)

      // Reset form
      setFormData({
        asset_id: "",
        maintenance_type: "preventive",
        scheduled_date: "",
        assigned_to: "",
        priority: "medium",
        description: "",
        cost: "",
        notes: "",
      })
    } catch (error) {
      toast({ title: "Error", description: "Failed to schedule maintenance", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Schedule Maintenance</DialogTitle>
          <DialogDescription>Create a new maintenance schedule for an asset.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            {/* Asset selection */}
            <div className="space-y-2">
              <Label htmlFor="asset_id">Asset *</Label>
              <Select
                value={formData.asset_id}
                onValueChange={(value) => setFormData({ ...formData, asset_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select asset" />
                </SelectTrigger>
                <SelectContent>
                  {assets.map((asset) => (
                    <SelectItem key={asset.id} value={asset.id.toString()}>
                      {asset.asset_code} - {asset.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Maintenance type & priority */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="maintenance_type">Maintenance Type *</Label>
                <Select
                  value={formData.maintenance_type}
                  onValueChange={(value) => setFormData({ ...formData, maintenance_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="preventive">Preventive</SelectItem>
                    <SelectItem value="corrective">Corrective</SelectItem>
                    <SelectItem value="predictive">Predictive</SelectItem>
                    <SelectItem value="inspection">Inspection</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority *</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Scheduled date & assigned to */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="scheduled_date">Scheduled Date *</Label>
                <Input
                  id="scheduled_date"
                  type="date"
                  required
                  value={formData.scheduled_date}
                  onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assigned_to">Assigned To</Label>
                <Select
                  value={formData.assigned_to}
                  onValueChange={(value) => setFormData({ ...formData, assigned_to: value })}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={users.length === 0 ? "No custodians available" : "Select custodian"}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {users.length === 0 ? (
                      <div className="p-2 text-sm text-muted-foreground text-center">
                        No custodians available
                      </div>
                    ) : (
                      users.map((user) => (
                        <SelectItem key={user.id} value={user.id.toString()}>
                          {user.full_name} ({user.role})
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the maintenance work to be performed..."
              />
            </div>

            {/* Cost & Notes */}
            <div className="space-y-2">
              <Label htmlFor="cost">Estimated Cost (₱)</Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional information..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Scheduling..." : "Schedule Maintenance"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
