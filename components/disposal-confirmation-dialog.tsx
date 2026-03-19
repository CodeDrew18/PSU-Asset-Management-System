"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface DisposalConfirmationDialogProps {
  open: boolean
  assetName: string
  onConfirm: () => void
  onCancel: () => void
  isLoading?: boolean
}

export function DisposalConfirmationDialog({
  open,
  assetName,
  onConfirm,
  onCancel,
  isLoading = false,
}: DisposalConfirmationDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Asset Disposal</AlertDialogTitle>
          <AlertDialogDescription>
            Is the asset <strong>{assetName}</strong> ready for disposal? Click OK to confirm and notify the department
            head, or select Cancel to continue regular maintenance.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex gap-4">
          <AlertDialogCancel onClick={onCancel} disabled={isLoading}>
            Cancel (Continue Maintenance)
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "Processing..." : "OK (Mark for Disposal)"}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
