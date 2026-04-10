import React from 'react';
import { Badge } from './ui/Badge';
import {
  Bell,
  MessageSquare,
  UserPlus,
  Zap,
  GitBranch,
  CheckCircle2 } from
'lucide-react';
import { Button } from './ui/Button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
const notifications = [
{
  id: 1,
  type: 'mention',
  icon: MessageSquare,
  title: 'Sarah mentioned you in a note',
  desc: '"Can you review the Q2 pipeline numbers?"',
  time: '5 min ago',
  read: false,
  avatar: 'https://i.pravatar.cc/150?u=sarah'
},
{
  id: 2,
  type: 'assign',
  icon: UserPlus,
  title: 'New lead assigned to you',
  desc: 'Acme Corp — Enterprise tier, $45K ARR potential',
  time: '22 min ago',
  read: false,
  avatar: ''
},
{
  id: 3,
  type: 'workflow',
  icon: GitBranch,
  title: 'Workflow "Post-Demo Follow Up" completed',
  desc: '3 emails sent, 2 tasks created for Jake Miller',
  time: '1 hour ago',
  read: false,
  avatar: ''
},
{
  id: 4,
  type: 'automation',
  icon: Zap,
  title: 'Sequence paused — bounce detected',
  desc: 'Contact: lisa@techstart.io — hard bounce on step 2',
  time: '2 hours ago',
  read: true,
  avatar: ''
},
{
  id: 5,
  type: 'mention',
  icon: MessageSquare,
  title: 'Jake commented on deal "CloudSync renewal"',
  desc: '"Pushed to next quarter, updating forecast."',
  time: '3 hours ago',
  read: true,
  avatar: 'https://i.pravatar.cc/150?u=jake'
},
{
  id: 6,
  type: 'assign',
  icon: CheckCircle2,
  title: 'Task completed by Maria',
  desc: 'Send proposal to Globex — marked done',
  time: '5 hours ago',
  read: true,
  avatar: 'https://i.pravatar.cc/150?u=maria'
}];

export function NotificationsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Notifications
          </h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            Stay on top of what's happening.
          </p>
        </div>
        <Button variant="outline" size="sm" className="text-[13px]">
          Mark all as read
        </Button>
      </div>

      <div className="space-y-1">
        {notifications.map((n) =>
        <div
          key={n.id}
          className={`flex items-start gap-3 p-4 rounded-lg transition-colors hover:bg-muted/50 cursor-pointer ${!n.read ? 'bg-muted/30' : ''}`}>
          
            <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
              {n.avatar ?
            <Avatar className="h-9 w-9">
                  <AvatarImage src={n.avatar} />
                  <AvatarFallback>
                    <n.icon className="h-4 w-4" strokeWidth={1.5} />
                  </AvatarFallback>
                </Avatar> :

            <n.icon
              className="h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />

            }
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p
                className={`text-[14px] ${!n.read ? 'font-medium' : 'text-muted-foreground'}`}>
                
                  {n.title}
                </p>
                {!n.read &&
              <div className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
              }
              </div>
              <p className="text-[13px] text-muted-foreground mt-0.5 truncate">
                {n.desc}
              </p>
            </div>
            <span className="text-[12px] text-muted-foreground flex-shrink-0 mt-0.5">
              {n.time}
            </span>
          </div>
        )}
      </div>
    </div>);

}