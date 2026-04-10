import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'./ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
const activities = [
{
  id: 1,
  user: {
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    initials: 'SJ'
  },
  action: 'closed deal with',
  target: 'Acme Corp',
  time: '2 hours ago'
},
{
  id: 2,
  user: {
    name: 'Michael Chen',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    initials: 'MC'
  },
  action: 'added new contact',
  target: 'Jane Doe',
  time: '4 hours ago'
},
{
  id: 3,
  user: {
    name: 'Emma Davis',
    avatar: 'https://i.pravatar.cc/150?u=emma',
    initials: 'ED'
  },
  action: 'moved deal to Negotiation',
  target: 'Global Industries',
  time: '5 hours ago'
},
{
  id: 4,
  user: {
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=david',
    initials: 'DW'
  },
  action: 'completed task',
  target: 'Follow up call',
  time: 'Yesterday'
},
{
  id: 5,
  user: {
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    initials: 'SJ'
  },
  action: 'created proposal for',
  target: 'TechNova Solutions',
  time: 'Yesterday'
}];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest team actions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {activities.map((activity) =>
          <div key={activity.id} className="flex items-start gap-3 px-3 py-2 rounded-md hover:bg-neutral-200/50 dark:hover:bg-muted/50 transition-colors cursor-pointer">
              <Avatar className="h-7 w-7 mt-0.5">
                <AvatarImage
                src={activity.user.avatar}
                alt={activity.user.name} />
              
                <AvatarFallback className="text-[10px]">
                  {activity.user.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-0.5">
                <p className="text-[13px] text-foreground leading-snug">
                  <span className="font-medium">{activity.user.name}</span>{' '}
                  <span className="text-muted-foreground">
                    {activity.action}
                  </span>{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {activity.time}
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>);

}