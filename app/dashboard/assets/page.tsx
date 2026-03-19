// "use client"

// import { useEffect, useState } from "react"
// import { Plus, Search, Filter } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { AddAssetDialog } from "@/components/add-asset-dialog"
// import { ViewAssetDialog } from "@/components/view-asset-dialog"
// import { EditAssetDialog } from "@/components/edit-asset-dialog"
// import { useAuth } from "@/components/auth-provider"

// const statusColors: Record<string, string> = {
//   available: "bg-green-500/10 text-green-700 border-green-300",
//   in_use: "bg-blue-500/10 text-blue-700 border-blue-300",
//   maintenance: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
//   disposed: "bg-red-500/10 text-red-700 border-red-300",
//   lost: "bg-gray-500/10 text-gray-700 border-gray-300",
// }

// export default function AssetsPage() {
//   const { user } = useAuth()
//   const [assets, setAssets] = useState<any[]>([])
//   const [categories, setCategories] = useState<any[]>([])
//   const [departments, setDepartments] = useState<any[]>([])
//   const [loading, setLoading] = useState(true)
//   const [search, setSearch] = useState("")
//   const [statusFilter, setStatusFilter] = useState("")
//   const [dialogOpen, setDialogOpen] = useState(false)
//   const [viewOpen, setViewOpen] = useState(false)
//   const [editOpen, setEditOpen] = useState(false)
//   const [selectedAsset, setSelectedAsset] = useState<any | null>(null)

//   const [departmentFilter, setDepartmentFilter] = useState("")


//   const canAddAsset = user && (user.role === "admin" || user.role === "department_head")

//   useEffect(() => {
//     fetchAssets()
//     fetchCategories()
//     fetchDepartments()
//   }, [search, statusFilter])

//   const fetchAssets = async () => {
//     try {
//       const params = new URLSearchParams()
//       if (search) params.append("search", search)
//       if (statusFilter && statusFilter !== "all") params.append("status", statusFilter)

//       const response = await fetch(`/api/assets?${params}`)
//       const data = await response.json()
//       setAssets(data.assets || [])
//     } catch (error) {
//       console.error("[v0] Failed to fetch assets:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const fetchCategories = async () => {
//     try {
//       const response = await fetch("/api/categories")
//       const data = await response.json()
//       setCategories(data.categories || [])
//     } catch (error) {
//       console.error("[v0] Failed to fetch categories:", error)
//     }
//   }

//   const fetchDepartments = async () => {
//     try {
//       const response = await fetch("/api/departments")
//       const data = await response.json()
//       setDepartments(data.departments || [])
//     } catch (error) {
//       console.error("[v0] Failed to fetch departments:", error)
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Assets</h1>
//           <p className="text-muted-foreground">Manage and track all university assets</p>
//         </div>
//         <div className="flex gap-2">
//           {canAddAsset && (
//             <Button onClick={() => setDialogOpen(true)}>
//               <Plus className="mr-2 h-4 w-4" />
//               Add Asset
//             </Button>
//           )}
//           <Button onClick={() => { fetchAssets() }} variant="ghost">Refresh</Button>
//         </div>
//       </div>

//       <Card>
//         <CardHeader>
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <CardTitle>Asset Inventory</CardTitle>
//               <CardDescription>{assets.length} total assets in the system</CardDescription>
//             </div>
//             <div className="flex gap-2">
//               <div className="relative">
//                 <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search assets..."
//                   className="pl-8 w-[250px]"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                 />
//               </div>
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="w-[150px]">
//                   <Filter className="mr-2 h-4 w-4" />
//                   <SelectValue placeholder="Filter" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Status</SelectItem>
//                   <SelectItem value="available">Available</SelectItem>
//                   <SelectItem value="in_use">In Use</SelectItem>
//                   <SelectItem value="maintenance">Maintenance</SelectItem>
//                   <SelectItem value="disposed">Disposed</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {/* Grid of asset cards for visual browsing */}
//           {loading ? (
//             <div className="flex items-center justify-center py-8">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//             </div>
//           ) : assets.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">No assets found</div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {assets.map((asset) => (
//                 <div key={asset.id} className="border rounded-lg overflow-hidden bg-white shadow-sm">
//                   <div className="h-40 bg-muted flex items-center justify-center overflow-hidden">
//                     {asset.image_url ? (
//                       // eslint-disable-next-line @next/next/no-img-element
//                       <img src={asset.image_url} alt={asset.name} className="w-full h-full object-cover" />
//                     ) : (
//                       <div className="text-muted-foreground">No image</div>
//                     )}
//                   </div>
//                   <div className="p-4">
//                     <div className="flex items-start justify-between">
//                       <div>
//                         <p className="font-medium">{asset.name}</p>
//                         <p className="text-xs text-muted-foreground font-mono">{asset.asset_code}</p>
//                       </div>
//                       <Badge variant="outline" className={statusColors[asset.status]}>
//                         {asset.status.replace("_", " ")}
//                       </Badge>
//                     </div>

//                     <div className="mt-3 text-sm text-muted-foreground">
//                       <p>{asset.category_name || "-"} • {asset.department_name || "-"}</p>
//                       <p className="mt-1">Location: {asset.location || "-"}</p>
//                       <p className="mt-1">Quantity: {asset.quantity || 1}</p>
//                       <p className="mt-1">Value: ₱{asset.purchase_cost?.toLocaleString() || 0}</p>
//                     </div>

//                     <div className="mt-4 flex gap-2">
//                       <Button
//                         size="sm"
//                         variant="ghost"
//                         onClick={async () => {
//                           setSelectedAsset(asset)
//                           setViewOpen(true)
//                         }}
//                       >
//                         View
//                       </Button>
//                       {canAddAsset && (
//                         <Button
//                           size="sm"
//                           onClick={() => {
//                             setSelectedAsset(asset)
//                             setEditOpen(true)
//                           }}
//                         >
//                           Edit
//                         </Button>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </CardContent>
//       </Card>

//       <AddAssetDialog
//         open={dialogOpen}
//         onOpenChange={setDialogOpen}
//         onSuccess={fetchAssets}
//         categories={categories}
//         departments={departments}
//       />

//       {/* View and Edit modals */}
//       <ViewAssetDialog
//         open={viewOpen}
//         onOpenChange={setViewOpen}
//         asset={selectedAsset}
//         onEdit={canAddAsset ? () => { setViewOpen(false); setEditOpen(true) } : undefined}
//       />
//       <EditAssetDialog open={editOpen} onOpenChange={setEditOpen} onSuccess={fetchAssets} asset={selectedAsset} categories={categories} departments={departments} />
//     </div>
//   )
// }



"use client"

import { useEffect, useState } from "react"
import { Plus, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddAssetDialog } from "@/components/add-asset-dialog"
import { ViewAssetDialog } from "@/components/view-asset-dialog"
import { EditAssetDialog } from "@/components/edit-asset-dialog"
import { useAuth } from "@/components/auth-provider"

const statusColors: Record<string, string> = {
  available: "bg-green-500/10 text-green-700 border-green-300",
  in_use: "bg-blue-500/10 text-blue-700 border-blue-300",
  maintenance: "bg-yellow-500/10 text-yellow-700 border-yellow-300",
  disposed: "bg-red-500/10 text-red-700 border-red-300",
  lost: "bg-gray-500/10 text-gray-700 border-gray-300",
}

export default function AssetsPage() {
  const { user } = useAuth()

  const [assets, setAssets] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [departments, setDepartments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all") // Combined filter for status + department

  const [dialogOpen, setDialogOpen] = useState(false)
  const [viewOpen, setViewOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<any | null>(null)

  const canAddAsset = user && (user.role === "admin" || user.role === "department_head")
  const canFilter = user && (user.role === "admin" || user.role === "custodian" || user.role === "department_head" || user.role === "viewer")

  useEffect(() => {
    fetchAssets()
    fetchCategories()
    fetchDepartments()
  }, [search, filter])

  const fetchAssets = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (search) params.append("search", search)
      if (filter && filter !== "all") params.append("filter", filter)

      const res = await fetch(`/api/assets?${params}`)
      const data = await res.json()
      setAssets(data.assets || [])
    } catch (err) {
      console.error("[v0] Failed to fetch assets:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories")
      const data = await res.json()
      setCategories(data.categories || [])
    } catch (err) {
      console.error("[v0] Failed to fetch categories:", err)
    }
  }

  const fetchDepartments = async () => {
    try {
      const res = await fetch("/api/departments")
      const data = await res.json()
      setDepartments(data.departments || [])
    } catch (err) {
      console.error("[v0] Failed to fetch departments:", err)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assets</h1>
          <p className="text-muted-foreground">Manage and track all university assets</p>
        </div>
        <div className="flex gap-2">
          {canAddAsset && (
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Asset
            </Button>
          )}
          <Button variant="ghost" onClick={fetchAssets}>Refresh</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Asset Inventory</CardTitle>
              <CardDescription>{assets.length} total assets in the system</CardDescription>
            </div>

            {/* Combined Filter */}
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search assets..."
                  className="pl-8 w-[250px]"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {canFilter && (
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-[200px]">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="All Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Filter</SelectItem>

                    {/* Status options */}
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="in_use">In Use</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="disposed">Disposed</SelectItem>
                    <SelectItem value="lost">Lost</SelectItem>

                    {/* Departments options */}
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={`department_${dept.id}`}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin h-8 w-8 border-b-2 border-primary rounded-full" />
            </div>
          ) : assets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No assets found</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {assets.map((asset) => (
                <div key={asset.id} className="border rounded-lg bg-white shadow-sm overflow-hidden">
                  <div className="h-40 bg-muted flex items-center justify-center">
                    {asset.image_url ? (
                      <img src={asset.image_url} alt={asset.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-muted-foreground">No image</span>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-medium">{asset.name}</p>
                        <p className="text-xs font-mono text-muted-foreground">{asset.asset_code}</p>
                      </div>
                      <Badge variant="outline" className={statusColors[asset.status]}>
                        {asset.status.replace("_", " ")}
                      </Badge>
                    </div>

                    <div className="mt-3 text-sm text-muted-foreground">
                      <p>{asset.category_name || "-"} • {asset.department_name || "-"}</p>
                      <p>Location: {asset.location || "-"}</p>
                      <p>Quantity: {asset.quantity || 1}</p>
                      <p>Value: ₱{asset.purchase_cost?.toLocaleString() || 0}</p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="ghost" onClick={() => { setSelectedAsset(asset); setViewOpen(true) }}>
                        View
                      </Button>
                      {canAddAsset && (
                        <Button size="sm" onClick={() => { setSelectedAsset(asset); setEditOpen(true) }}>
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AddAssetDialog open={dialogOpen} onOpenChange={setDialogOpen} onSuccess={fetchAssets} categories={categories} departments={departments} />

      <ViewAssetDialog
        open={viewOpen}
        onOpenChange={setViewOpen}
        asset={selectedAsset}
        onEdit={canAddAsset ? () => { setViewOpen(false); setEditOpen(true) } : undefined}
      />

      <EditAssetDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        onSuccess={fetchAssets}
        asset={selectedAsset}
        categories={categories}
        departments={departments}
      />
    </div>
  )
}
