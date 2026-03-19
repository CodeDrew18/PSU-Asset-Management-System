"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/components/auth-provider"
interface EditAssetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
  asset: any | null
  categories: any[]
  departments: any[]
}

export function EditAssetDialog({ open, onOpenChange, onSuccess, asset, categories, departments }: EditAssetDialogProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<any>({})
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [removeImage, setRemoveImage] = useState(false)

  useEffect(() => {
    if (asset) {
      setFormData({
        asset_code: asset.asset_code,
        name: asset.name,
        description: asset.description || "",
        category_id: asset.category_id || "",
        department_id: asset.department_id || "",
        purchase_date: asset.purchase_date || "",
        purchase_cost: asset.purchase_cost || "",
        supplier: asset.supplier || "",
        warranty_expiry: asset.warranty_expiry || "",
        location: asset.location || "",
        status: asset.status || "available",
        condition_rating: asset.condition_rating || "good",
        serial_number: asset.serial_number || "",
        model: asset.model || "",
        brand: asset.brand || "",
        notes: asset.notes || "",
        quantity: asset.quantity || 1,
      })
      setPreview(asset.image_url || null)
      setRemoveImage(false)
    }
  }, [asset])

  useEffect(() => {
    if (!open) {
      setImageFile(null)
      setPreview(null)
      setRemoveImage(false)
    }
  }, [open])

  const { user } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!asset) return
    setLoading(true)
    try {
      let response: Response
      const id = asset.id

      if (imageFile || removeImage) {
        const fd = new FormData()
        Object.keys(formData).forEach((k) => {
          fd.append(k, String((formData as any)[k] ?? ""))
        })
        if (imageFile) fd.append("image", imageFile)
        if (removeImage) fd.append("remove_image", "1")

        response = await fetch(`/api/assets/${encodeURIComponent(String(id))}`, {
          method: "PUT",
          body: fd,
        })
      } else {
        response = await fetch(`/api/assets/${encodeURIComponent(String(id))}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
      }

      if (!response.ok) {
        const txt = await response.text()
        console.error('[v0] Update asset failed', txt)
        throw new Error('Failed to update asset')
      }

      toast({ title: "Asset updated", description: "Asset details updated successfully" })
      onSuccess()
      onOpenChange(false)
    } catch (err) {
      console.error(err)
      toast({ title: "Error", description: "Failed to update asset", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Asset</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Asset Code</Label>
              <Input value={formData.asset_code || ""} onChange={(e) => setFormData({ ...formData, asset_code: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Name</Label>
              <Input value={formData.name || ""} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={formData.description || ""} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <Select value={String(formData.category_id || "")} onValueChange={(v) => setFormData({ ...formData, category_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Department</Label>
              <Select value={String(formData.department_id || "")} onValueChange={(v) => setFormData({ ...formData, department_id: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((d) => (
                    <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Location</Label>
              <Input value={formData.location || ""} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Quantity</Label>
              <Input
                type="number"
                min="1"
                value={formData.quantity || 1}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea value={formData.notes || ""} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
          </div>

          <div className="space-y-2">
            <Label>Image</Label>
            <div className="flex items-center gap-4">
              <input type="file" accept="image/*" onChange={(e) => {
                const f = e.target.files && e.target.files[0]
                if (f) {
                  setImageFile(f)
                  setPreview(URL.createObjectURL(f))
                  setRemoveImage(false)
                }
              }} />

              {preview ? (
                <div className="w-28 h-28 rounded-md overflow-hidden border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={preview} alt="preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                formData && formData.image_url ? (
                  <div className="w-28 h-28 rounded-md overflow-hidden border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={formData.image_url} alt="current" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">No image</div>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <input id="remove_image" type="checkbox" checked={removeImage} onChange={(e) => setRemoveImage(e.target.checked)} />
              <label htmlFor="remove_image" className="text-sm">Remove existing image</label>
            </div>
          </div>

          <DialogFooter>
            {user?.role === "admin" && (
              <Button
                type="button"
                variant="ghost"
                onClick={async () => {
                  if (!asset) return
                  if (!confirm('Delete this asset? This action is irreversible.')) return
                  try {
                    setLoading(true)
                    const res = await fetch(`/api/assets/${asset.id}`, { method: 'DELETE' })
                    if (!res.ok) throw new Error('Delete failed')
                    toast({ title: 'Deleted', description: 'Asset deleted' })
                    onSuccess()
                    onOpenChange(false)
                  } catch (e) {
                    console.error('[v0] Delete asset failed', e)
                    toast({ title: 'Error', description: 'Failed to delete asset', variant: 'destructive' })
                  } finally { setLoading(false) }
                }}
              >
                Delete
              </Button>
            )}

            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save changes"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}