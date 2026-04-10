import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter } from
'./ui/Dialog';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Switch } from './ui/Switch';
import { Label } from './ui/Label';
import { Rocket, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
interface PublishDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}
export function PublishDialog({
  open,
  onOpenChange,
  onConfirm
}: PublishDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
              <Rocket className="h-5 w-5 text-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <DialogTitle className="text-lg tracking-tight">
                Publish Workflow
              </DialogTitle>
              <p className="text-[13px] text-muted-foreground mt-1">
                Make this workflow active and start processing events.
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Pre-flight Checks */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
              Pre-flight Checks
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[13px]">
                <CheckCircle2
                  className="h-4 w-4 text-foreground"
                  strokeWidth={2} />
                
                <span>All required fields are configured</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <CheckCircle2
                  className="h-4 w-4 text-foreground"
                  strokeWidth={2} />
                
                <span>Connections to external apps are authenticated</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <CheckCircle2
                  className="h-4 w-4 text-foreground"
                  strokeWidth={2} />
                
                <span>Test run completed successfully</span>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-muted border border-border rounded-md p-4 flex gap-3">
            <AlertTriangle
              className="h-5 w-5 text-muted-foreground flex-shrink-0"
              strokeWidth={1.5} />
            
            <div className="space-y-1">
              <h5 className="text-[13px] font-medium text-foreground">
                Estimated Volume Warning
              </h5>
              <p className="text-[12px] text-muted-foreground leading-relaxed">
                Based on historical data, this trigger event occurs
                approximately <strong>450 times per day</strong>. Ensure your
                connected API limits can handle this volume.
              </p>
            </div>
          </div>

          {/* Settings */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-[13px] font-medium">
                  Enable immediately
                </Label>
                <p className="text-[11px] text-muted-foreground">
                  Workflow will start processing new events right away.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-[13px] font-medium">
                  Process historical data
                </Label>
                <p className="text-[11px] text-muted-foreground">
                  Run this workflow on events from the last 24 hours.
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        <DialogFooter className="p-4 border-t border-border bg-muted/30 flex justify-between items-center sm:justify-between">
          <Badge
            variant="outline"
            className="font-normal text-[11px] bg-background">
            
            <Zap className="h-3 w-3 mr-1 text-muted-foreground" strokeWidth={1.5} />
            Consumes ~1.2 credits/run
          </Badge>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={onConfirm}>
              Publish Workflow
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>);

}