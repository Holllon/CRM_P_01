import React, { ComponentType } from 'react';
import { Badge } from './ui/Badge';
import {
  CheckCircle2,
  AlertCircle,
  Loader,
  Plus,
  Zap,
  GitBranch,
  Mail
} from 'lucide-react';

export type NodeType = 'trigger' | 'condition' | 'action' | 'logic';
export type NodeStatus = 'ready' | 'error' | 'running' | 'idle';

interface WorkflowNodeBlockProps {
  type: NodeType;
  title: string;
  subtitle?: string;
  icon?: ComponentType<any>;
  selected?: boolean;
  status?: NodeStatus;
  onClick?: () => void;
  showAddButton?: boolean;
  onAddClick?: () => void;
}

const typeConfig: Record<NodeType, { label: string; accent: string; iconBg: string }> = {
  trigger: {
    label: 'Trigger',
    accent: 'border-violet-200 dark:border-violet-800',
    iconBg: 'bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800'
  },
  condition: {
    label: 'Condition',
    accent: 'border-amber-200 dark:border-amber-800',
    iconBg: 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800'
  },
  action: {
    label: 'Action',
    accent: 'border-emerald-200 dark:border-emerald-800',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
  },
  logic: {
    label: 'Logic',
    accent: 'border-sky-200 dark:border-sky-800',
    iconBg: 'bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-800'
  }
};

const statusConfig: Record<NodeStatus, { icon: ComponentType<any>; className: string; label: string } | null> = {
  ready: { icon: CheckCircle2, className: 'text-emerald-500', label: 'Ready' },
  error: { icon: AlertCircle, className: 'text-red-500', label: 'Error' },
  running: { icon: Loader, className: 'text-blue-500 animate-spin', label: 'Running' },
  idle: null
};

export function WorkflowNodeBlock({
  type,
  title,
  subtitle,
  icon: Icon,
  selected = false,
  status = 'idle',
  onClick,
  showAddButton = false,
  onAddClick
}: WorkflowNodeBlockProps) {
  const config = typeConfig[type];
  const statusInfo = statusConfig[status];

  return (
    <div className="relative">
      {/* Top connector dot */}
      <div className="flex justify-center">
        <div className="h-3 w-3 rounded-full bg-background border-2 border-border" />
      </div>

      <div
        onClick={onClick}
        className={`
          relative bg-background border-2 rounded-xl p-4 w-[280px] cursor-pointer
          transition-all duration-150 hover:shadow-lg hover:shadow-foreground/5
          ${selected
            ? `border-foreground shadow-lg shadow-foreground/10`
            : `border-border hover:border-foreground/30`
          }
        `}>

        {/* Type label */}
        <div className="absolute -top-3 left-4">
          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border bg-background ${config.accent} text-muted-foreground`}>
            {config.label}
          </span>
        </div>

        {/* Status indicator */}
        {statusInfo && (
          <div className="absolute top-3 right-3">
            <statusInfo.icon className={`h-3.5 w-3.5 ${statusInfo.className}`} strokeWidth={2} />
          </div>
        )}

        {/* Content */}
        <div className="flex items-start gap-3 mt-2">
          {Icon && (
            <div className={`h-9 w-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${config.iconBg}`}>
              <Icon className="h-4 w-4" strokeWidth={1.5} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h4 className="text-[14px] font-medium leading-tight mb-1">{title}</h4>
            {subtitle && (
              <p className="text-[12px] text-muted-foreground line-clamp-2 leading-snug">{subtitle}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom connector dot */}
      <div className="flex justify-center">
        <div className="h-3 w-3 rounded-full bg-background border-2 border-border" />
      </div>

      {/* Add Button */}
      {showAddButton && (
        <div className="flex justify-center mt-1">
          <button
            onClick={onAddClick}
            className="h-7 w-7 rounded-full bg-background border border-border hover:bg-foreground hover:text-background transition-all flex items-center justify-center shadow-sm hover:shadow-md">
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}