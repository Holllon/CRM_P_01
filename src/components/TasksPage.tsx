import React, { useState } from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import {
  CircleCheck,
  Circle,
  Clock,
  Plus,
  Search,
  Calendar,
  Flag } from
'lucide-react';
type Priority = 'high' | 'medium' | 'low';
const tasks = [
{
  id: 1,
  title: 'Send proposal to Acme Corp',
  due: 'Today',
  priority: 'high' as Priority,
  done: false,
  project: 'Sales'
},
{
  id: 2,
  title: 'Follow up with CloudSync on renewal',
  due: 'Today',
  priority: 'high' as Priority,
  done: false,
  project: 'Sales'
},
{
  id: 3,
  title: 'Review Q2 pipeline report',
  due: 'Tomorrow',
  priority: 'medium' as Priority,
  done: false,
  project: 'Reports'
},
{
  id: 4,
  title: 'Prepare demo for Globex meeting',
  due: 'Wed, Apr 9',
  priority: 'medium' as Priority,
  done: false,
  project: 'Sales'
},
{
  id: 5,
  title: 'Update CRM fields for new lead scoring',
  due: 'Thu, Apr 10',
  priority: 'low' as Priority,
  done: false,
  project: 'Ops'
},
{
  id: 6,
  title: 'Send onboarding docs to new hire',
  due: 'Yesterday',
  priority: 'high' as Priority,
  done: true,
  project: 'HR'
},
{
  id: 7,
  title: 'Log call notes from Initech demo',
  due: 'Yesterday',
  priority: 'medium' as Priority,
  done: true,
  project: 'Sales'
}];

const priorityColor: Record<Priority, string> = {
  high: 'text-red-400',
  medium: 'text-yellow-400',
  low: 'text-muted-foreground'
};
export function TasksPage() {
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const filtered = tasks.filter((t) =>
  filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            {tasks.filter((t) => !t.done).length} open tasks
          </p>
        </div>
        <Button className="gap-2" size="sm">
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Add Task
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search
            className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
            strokeWidth={1.5} />
          
          <Input
            placeholder="Search tasks..."
            className="pl-9 h-9 text-[13px]" />
          
        </div>
        <div className="flex gap-1">
          {(['all', 'active', 'done'] as const).map((f) =>
          <Button
            key={f}
            variant={filter === f ? 'secondary' : 'ghost'}
            size="sm"
            className="text-[13px] capitalize"
            onClick={() => setFilter(f)}>
            
              {f}
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-1">
        {filtered.map((task) => (
          <div
            key={task.id}
            className={`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-200/50 dark:hover:bg-muted/50 transition-all group cursor-pointer ${task.done ? 'opacity-50' : ''}`}
          >
          
            {task.done ?
          <CircleCheck
            className="h-5 w-5 text-muted-foreground flex-shrink-0"
            strokeWidth={1.5} /> :


          <Circle
            className="h-5 w-5 text-muted-foreground flex-shrink-0"
            strokeWidth={1.5} />

          }
            <div className="flex-1 min-w-0">
              <p
              className={`text-[14px] ${task.done ? 'line-through text-muted-foreground' : ''}`}>
              
                {task.title}
              </p>
            </div>
            <Badge variant="outline" className="text-[11px] font-normal">
              {task.project}
            </Badge>
            <Flag
            className={`h-3.5 w-3.5 flex-shrink-0 ${priorityColor[task.priority]}`}
            strokeWidth={1.5} />
          
            <span className="text-[12px] text-muted-foreground flex-shrink-0 flex items-center gap-1">
              <Calendar className="h-3 w-3" strokeWidth={1.5} />
              {task.due}
            </span>
          </div>
        ))}
      </div>
    </div>);

}