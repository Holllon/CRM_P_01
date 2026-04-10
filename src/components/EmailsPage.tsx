import React, { useState } from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { Search, Pencil, Paperclip, Star, Archive } from 'lucide-react';
const emails = [
{
  id: 2,
  from: 'Tom Bradley',
  email: 'tom@acmecorp.com',
  avatar: 'https',
  subject: 'Contract Review — Final Version',
  preview:
  'Attached is the final redlined version. Legal has approved all changes on our end...',
  time: '9:15 AM',
  starred: false,
  unread: true
},
{
  id: 3,
  from: 'Maria Santos',
  email: 'maria@globex.com',
  avatar: 'https://i.pravatar.cc/150?u=maria2',
  subject: 'Demo Reschedule',
  preview:
  'Hi, would it be possible to move our Thursday demo to Friday at 2pm instead?...',
  time: 'Yesterday',
  starred: false,
  unread: false
},
{
  id: 4,
  from: 'Jake Miller',
  email: 'jake@internal.co',
  avatar: 'https://i.pravatar.cc/150?u=jake',
  subject: 'Q2 Forecast Update',
  preview:
  'Updated the forecast sheet with the latest numbers. CloudSync moved to next quarter...',
  time: 'Yesterday',
  starred: true,
  unread: false
},
{
  id: 5,
  from: 'Support Bot',
  email: 'noreply@axon.app',
  avatar: '',
  subject: 'Weekly Digest — 14 sequences active',
  preview:
  'Your weekly automation summary: 142 emails sent, 89% open rate, 3 bounces detected...',
  time: 'Apr 5',
  starred: false,
  unread: false
}];

export function EmailsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Emails</h1>
          <p className="text-[13px] text-muted-foreground mt-1">
            {emails.filter((e) => e.unread).length} unread
          </p>
        </div>
        <Button className="gap-2" size="sm">
          <Pencil className="h-4 w-4" strokeWidth={1.5} />
          Compose
        </Button>
      </div>

      <div className="relative max-w-xs">
        <Search
          className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
          strokeWidth={1.5} />
        
        <Input
          placeholder="Search emails..."
          className="pl-9 h-9 text-[13px]" />
        
      </div>

      <div className="border border-border rounded-lg bg-card divide-y divide-border overflow-hidden">
        {emails.map((email) =>
        <div
          key={email.id}
          onClick={() => setSelected(email.id)}
          className={`flex items-center gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-muted/50 ${selected === email.id ? 'bg-muted/50' : ''} ${email.unread ? 'bg-muted/20' : ''}`}>
          
            <Avatar className="h-9 w-9 flex-shrink-0">
              {email.avatar ? <AvatarImage src={email.avatar} /> : null}
              <AvatarFallback className="text-[12px]">
                {email.from.
              split(' ').
              map((n) => n[0]).
              join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                className={`text-[14px] ${email.unread ? 'font-medium' : 'text-muted-foreground'}`}>
                
                  {email.from}
                </span>
                {email.unread &&
              <div className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
              }
              </div>
              <p
              className={`text-[13px] truncate ${email.unread ? 'font-medium' : 'text-muted-foreground'}`}>
              
                {email.subject}
              </p>
              <p className="text-[12px] text-muted-foreground truncate mt-0.5">
                {email.preview}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span className="text-[12px] text-muted-foreground">
                {email.time}
              </span>
              <Star
              className={`h-3.5 w-3.5 ${email.starred ? 'text-yellow-400 fill-yellow-400' : 'text-transparent'}`}
              strokeWidth={1.5} />
            
            </div>
          </div>
        )}
      </div>
    </div>);

}