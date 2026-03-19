"use client"

import React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ViewAssetDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  asset: any | null
  onEdit?: () => void
}

export function ViewAssetDialog({ open, onOpenChange, asset, onEdit }: ViewAssetDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{asset?.name || 'Asset'}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-80 bg-muted flex items-center justify-center overflow-hidden rounded-md">
            {asset?.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset.image_url} alt={asset.name} className="w-full h-full object-cover" />
            ) : (
              <div className="text-muted-foreground">No image</div>
            )}
          </div>

          <div className="space-y-2">
            <p className="font-medium">Code: <span className="font-mono text-sm">{asset?.asset_code}</span></p>
            <p className="text-sm text-muted-foreground">Category: {asset?.category_name || '-'}</p>
            <p className="text-sm text-muted-foreground">Department: {asset?.department_name || '-'}</p>
            <p className="text-sm text-muted-foreground">Location: {asset?.location || '-'}</p>
            <p className="text-sm text-muted-foreground">Quantity: {asset?.quantity || 1}</p>
            <p className="text-sm text-muted-foreground">Status: {asset?.status?.replace('_', ' ') || '-'}</p>
            <p className="text-sm text-muted-foreground">Value: ₱{asset?.purchase_cost?.toLocaleString() || 0}</p>

            <div className="pt-2">
              <p className="text-sm">{asset?.description}</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          {onEdit && <Button variant="outline" onClick={onEdit}>Edit</Button>}
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}