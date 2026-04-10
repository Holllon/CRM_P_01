import React, { useState } from 'react';
import { ScrollArea } from './ui/ScrollArea';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Label } from './ui/Label';
import { Switch } from './ui/Switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './ui/Select';
import { Separator } from './ui/Separator';
import { Badge } from './ui/Badge';
import {
  X,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  GitBranch,
  Mail,
  MessageSquare,
  FileText,
  AlertCircle,
  RefreshCw,
  Play,
  Trash2
} from 'lucide-react';
import type { NodeType } from './WorkflowNodeBlock';

interface BlockConfigPanelProps {
  blockType: NodeType;
  blockTitle: string;
  onClose: () => void;
  onDelete?: () => void;
}

type PanelTab = 'config' | 'logs';

const mockLogs = [
  { id: 1, status: 'success', runAt: '2 mins ago', duration: '145ms', trigger: 'Ticket #4821 created' },
  { id: 2, status: 'success', runAt: '18 mins ago', duration: '198ms', trigger: 'Ticket #4820 created' },
  { id: 3, status: 'error', runAt: '1 hour ago', duration: '3.2s', trigger: 'Ticket #4819 created' },
  { id: 4, status: 'success', runAt: '2 hours ago', duration: '112ms', trigger: 'Ticket #4818 created' },
  { id: 5, status: 'success', runAt: '3 hours ago', duration: '89ms', trigger: 'Ticket #4817 created' },
];

function TriggerConfig() {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="trigger-event" className="text-[13px] font-medium">Trigger Event</Label>
        <Select defaultValue="record-created">
          <SelectTrigger id="trigger-event">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="record-created">Record Created</SelectItem>
            <SelectItem value="record-updated">Record Updated</SelectItem>
            <SelectItem value="record-deleted">Record Deleted</SelectItem>
            <SelectItem value="form-submitted">Form Submitted</SelectItem>
            <SelectItem value="webhook-received">Webhook Received</SelectItem>
            <SelectItem value="schedule">On Schedule</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-[11px] text-muted-foreground">The event that starts this flow.</p>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor="trigger-source" className="text-[13px] font-medium">Object Type</Label>
        <Select defaultValue="ticket">
          <SelectTrigger id="trigger-source">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ticket">Support Ticket</SelectItem>
            <SelectItem value="contact">Contact</SelectItem>
            <SelectItem value="deal">Deal</SelectItem>
            <SelectItem value="task">Task</SelectItem>
            <SelectItem value="company">Company</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Filter (optional)</Label>
        <div className="flex gap-2">
          <Select defaultValue="priority">
            <SelectTrigger className="flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="status">Status</SelectItem>
              <SelectItem value="assignee">Assignee</SelectItem>
              <SelectItem value="tag">Tag</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="equals">
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="equals">is</SelectItem>
              <SelectItem value="not-equals">is not</SelectItem>
              <SelectItem value="contains">contains</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Input placeholder="e.g., High" className="text-[13px]" defaultValue="High" />
      </div>
    </>
  );
}

function ConditionConfig() {
  return (
    <>
      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Field</Label>
        <Select defaultValue="priority">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="priority">Priority</SelectItem>
            <SelectItem value="status">Status</SelectItem>
            <SelectItem value="owner">Owner</SelectItem>
            <SelectItem value="tag">Tag</SelectItem>
            <SelectItem value="value">Deal Value</SelectItem>
            <SelectItem value="days_open">Days Open</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Operator</Label>
        <Select defaultValue="equals">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="equals">Equals</SelectItem>
            <SelectItem value="not-equals">Not Equals</SelectItem>
            <SelectItem value="contains">Contains</SelectItem>
            <SelectItem value="greater-than">Greater Than</SelectItem>
            <SelectItem value="less-than">Less Than</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor="condition-value" className="text-[13px] font-medium">Value</Label>
        <Input id="condition-value" placeholder="Enter value..." className="text-[13px]" defaultValue="High, Urgent" />
        <p className="text-[11px] text-muted-foreground">Separate multiple values with commas.</p>
      </div>
    </>
  );
}

function ActionConfig({ title }: { title: string }) {
  const isEmail = title.toLowerCase().includes('email');
  const isSlack = title.toLowerCase().includes('slack');
  const isTask = title.toLowerCase().includes('task');

  if (isEmail) return (
    <>
      <div className="space-y-2">
        <Label htmlFor="email-to" className="text-[13px] font-medium">To</Label>
        <Input id="email-to" defaultValue="{{contact.email}}" className="text-[13px] font-mono" />
        <p className="text-[11px] text-muted-foreground">Use <code className="px-1 bg-muted rounded text-[10px]">{'{{variable}}'}</code> to reference flow data.</p>
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="email-subject" className="text-[13px] font-medium">Subject</Label>
        <Input id="email-subject" defaultValue="Follow-up: Your recent support ticket" className="text-[13px]" />
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="email-body" className="text-[13px] font-medium">Body</Label>
        <Textarea id="email-body" rows={5} className="text-[13px]"
          defaultValue="Hi {{contact.first_name}},&#10;&#10;Thank you for reaching out. We wanted to follow up on your recent ticket..." />
      </div>
    </>
  );

  if (isSlack) return (
    <>
      <div className="space-y-2">
        <Label htmlFor="slack-channel" className="text-[13px] font-medium">Channel</Label>
        <Input id="slack-channel" defaultValue="#engineering-escalations" className="text-[13px] font-mono" />
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="slack-msg" className="text-[13px] font-medium">Message</Label>
        <Textarea id="slack-msg" rows={4} className="text-[13px]"
          defaultValue="🚨 High priority ticket escalated: #{{ticket.id}} — {{ticket.subject}}" />
        <p className="text-[11px] text-muted-foreground">Use <code className="px-1 bg-muted rounded text-[10px]">{'{{variable}}'}</code> to reference flow data.</p>
      </div>
    </>
  );

  if (isTask) return (
    <>
      <div className="space-y-2">
        <Label htmlFor="task-title" className="text-[13px] font-medium">Task Title</Label>
        <Input id="task-title" defaultValue="Follow up on escalated ticket {{ticket.id}}" className="text-[13px]" />
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="task-assignee" className="text-[13px] font-medium">Assign To</Label>
        <Select defaultValue="owner">
          <SelectTrigger id="task-assignee">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="owner">Ticket Owner</SelectItem>
            <SelectItem value="manager">Team Manager</SelectItem>
            <SelectItem value="specific">Specific User...</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Due Date</Label>
        <Select defaultValue="1d">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1h">In 1 hour</SelectItem>
            <SelectItem value="4h">In 4 hours</SelectItem>
            <SelectItem value="1d">In 1 day</SelectItem>
            <SelectItem value="3d">In 3 days</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </>
  );

  return (
    <>
      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Webhook URL</Label>
        <Input defaultValue="https://hooks.example.com/crm-flow" className="text-[13px] font-mono" />
      </div>
      <Separator />
      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Method</Label>
        <Select defaultValue="POST">
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="POST">POST</SelectItem>
            <SelectItem value="GET">GET</SelectItem>
            <SelectItem value="PATCH">PATCH</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div className="space-y-2">
        <Label className="text-[13px] font-medium">Body (JSON)</Label>
        <Textarea rows={5} className="text-[13px] font-mono"
          defaultValue={`{
  "ticket_id": "{{ticket.id}}",
  "priority": "{{ticket.priority}}"
}`} />
      </div>
    </>
  );
}

function LogsTab() {
  return (
    <div className="space-y-2">
      {mockLogs.map((log) => (
        <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors cursor-pointer">
          <div className="mt-0.5">
            {log.status === 'success'
              ? <CheckCircle2 className="h-4 w-4 text-emerald-500" strokeWidth={2} />
              : <XCircle className="h-4 w-4 text-red-500" strokeWidth={2} />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium truncate">{log.trigger}</p>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" strokeWidth={1.5} /> {log.runAt}
              </span>
              <span className="text-[11px] text-muted-foreground font-mono">{log.duration}</span>
            </div>
          </div>
          {log.status === 'error' && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 text-red-500 border-red-200 font-normal">Error</Badge>
          )}
        </div>
      ))}
    </div>
  );
}

export function BlockConfigPanel({ blockType, blockTitle, onClose, onDelete }: BlockConfigPanelProps) {
  const [activeTab, setActiveTab] = useState<PanelTab>('config');

  const typeLabels: Record<NodeType, string> = {
    trigger: 'trigger',
    condition: 'condition',
    action: 'action',
    logic: 'logic node'
  };

  return (
    <div className="w-[360px] border-l border-border bg-background flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-[15px] font-semibold leading-tight truncate">{blockTitle}</h3>
            <p className="text-[12px] text-muted-foreground mt-0.5 capitalize">{typeLabels[blockType]}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 flex-shrink-0" onClick={onClose}>
            <X className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted/50 rounded-lg p-1">
          {(['config', 'logs'] as PanelTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 text-[13px] font-medium rounded-md capitalize transition-all ${
                activeTab === tab
                  ? 'bg-background shadow-sm text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-5">
          {activeTab === 'config' ? (
            <>
              {blockType === 'trigger' && <TriggerConfig />}
              {blockType === 'condition' && <ConditionConfig />}
              {blockType === 'action' && <ActionConfig title={blockTitle} />}
              {blockType === 'logic' && <ConditionConfig />}

              <Separator />

              {/* Common Advanced */}
              <div className="space-y-3">
                <h4 className="text-[13px] font-medium">Advanced</h4>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-[13px]">Retry on Failure</Label>
                    <p className="text-[11px] text-muted-foreground">Retry up to 3 times on error</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-[13px]">Enable Logging</Label>
                    <p className="text-[11px] text-muted-foreground">Save run details for debugging</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <Separator className="my-6" />
              
              <div className="pt-2">
                <Button 
                  variant="outline" 
                  className="w-full text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600 gap-2"
                  onClick={onDelete}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Block
                </Button>
              </div>
            </>
          ) : (
            <LogsTab />
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="flex-shrink-0 p-4 border-t border-border flex gap-2">
        <Button variant="outline" className="flex-1 h-9 text-[13px]" onClick={onClose}>Cancel</Button>
        <Button className="flex-1 h-9 text-[13px]">Save Changes</Button>
      </div>
    </div>
  );
}