import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Label } from './ui/Label';
import { Switch } from './ui/Switch';
import { Badge } from './ui/Badge';
import { Settings, Tag, Clock, Save, X, Activity } from 'lucide-react';

interface FlowConfigModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  flowId: string;
}

export function FlowConfigModal({ open, onOpenChange, flowId }: FlowConfigModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-[500px] p-0 overflow-hidden bg-background border-border shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/[0.02]">
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded-lg bg-foreground text-background flex items-center justify-center">
               <Settings className="h-4 w-4" strokeWidth={2} />
             </div>
             <div>
               <h2 className="text-[16px] font-semibold text-foreground">Flow Configuration</h2>
               <p className="text-[12px] text-muted-foreground mr-1">ID: {flowId}</p>
             </div>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-muted-foreground hover:bg-muted hover:text-foreground transition-colors p-1.5 rounded-md"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
             <Label htmlFor="flow-name" className="text-[13px] font-medium">Flow Name</Label>
             <Input id="flow-name" defaultValue="Lead Qualification Process" className="text-[14px]" />
          </div>

          <div className="space-y-2">
             <Label htmlFor="flow-desc" className="text-[13px] font-medium">Description</Label>
             <Textarea 
               id="flow-desc" 
               defaultValue="Evaluates incoming leads and routes them to the correct regional sales manager."
               className="text-[13px] min-h-[80px]" 
             />
          </div>

          <div className="space-y-3">
             <Label className="text-[13px] font-medium flex items-center gap-2">
               <Tag className="h-3.5 w-3.5" /> Tags
             </Label>
             <div className="flex flex-wrap gap-2">
               <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 flex items-center gap-1 font-medium px-2 py-0.5">
                  sales <button className="ml-1 hover:text-blue-900"><X className="h-3 w-3" /></button>
               </Badge>
               <Badge className="bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100 flex items-center gap-1 font-medium px-2 py-0.5">
                  critical <button className="ml-1 hover:text-amber-900"><X className="h-3 w-3" /></button>
               </Badge>
               <Badge variant="outline" className="border-dashed text-muted-foreground hover:bg-muted cursor-pointer transition-colors px-2 py-0.5">
                  + Add Tag
               </Badge>
             </div>
             <p className="text-[11px] text-muted-foreground">Tags help you filter and organize your flows in the main list.</p>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-[13px] font-semibold flex items-center gap-2">
               <Clock className="h-4 w-4 text-muted-foreground" /> Advanced Execution Controls
            </h3>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                 <Label className="text-[13px]">Timeout Limit</Label>
                 <p className="text-[11px] text-muted-foreground">Fail automatically if execution takes longer than</p>
              </div>
              <div className="flex items-center gap-2">
                 <Input className="w-16 h-8 text-center" defaultValue="60" />
                 <span className="text-[12px] text-muted-foreground">seconds</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="space-y-0.5">
                 <div className="flex items-center gap-2">
                    <Label className="text-[13px]">Debug Mode</Label>
                    <Badge variant="secondary" className="px-1.5 py-0 text-[10px] uppercase font-semibold">Dev</Badge>
                 </div>
                 <p className="text-[11px] text-muted-foreground">Store detailed payload information for every node</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/[0.03]">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
             <Activity className="h-3.5 w-3.5" />
             Last edited 2 mins ago
          </div>
          <div className="flex gap-2">
             <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
             <Button className="gap-2">
               <Save className="h-4 w-4" strokeWidth={2} />
               Save Config
             </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
