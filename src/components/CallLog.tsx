import React from 'react';
import { ScrollArea } from './ui/ScrollArea';
import { Tabs, TabsList, TabsTrigger } from './ui/Tabs';
import { Input } from './ui/Input';
import {
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Search,
  Sparkles } from
'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
interface Call {
  id: string;
  contactName: string;
  company: string;
  avatar: string;
  direction: 'incoming' | 'outgoing' | 'missed';
  duration: string;
  timeAgo: string;
  hasInsights: boolean;
}
interface CallLogProps {
  calls: Call[];
  selectedCallId: string;
  onSelectCall: (id: string) => void;
  onOpenContactCard: (name: string, company: string) => void;
}
export function CallLog({
  calls,
  selectedCallId,
  onSelectCall,
  onOpenContactCard
}: CallLogProps) {
  return (
    <div className="flex flex-col h-full bg-background border border-border rounded-md overflow-hidden">
      <div className="p-4 border-b border-border space-y-3">
        <div className="relative">
          <Search
            className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
            strokeWidth={1.5} />
          
          <Input
            placeholder="Search calls..."
            className="pl-9 h-9 text-[13px]" />
          
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full grid grid-cols-4 h-8">
            <TabsTrigger value="all" className="text-[12px]">
              All
            </TabsTrigger>
            <TabsTrigger value="incoming" className="text-[12px]">
              In
            </TabsTrigger>
            <TabsTrigger value="outgoing" className="text-[12px]">
              Out
            </TabsTrigger>
            <TabsTrigger value="missed" className="text-[12px]">
              Missed
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        <div className="divide-y divide-border">
          {calls.map((call) =>
          <div
            key={call.id}
            onClick={() => onSelectCall(call.id)}
            className={`p-4 cursor-pointer transition-colors hover:bg-muted/50 ${selectedCallId === call.id ? 'bg-muted border-l-2 border-l-foreground' : 'border-l-2 border-l-transparent'}`}>
            
              <div className="flex items-start gap-3">
                <Avatar
                className="h-9 w-9 cursor-pointer hover:opacity-70 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenContactCard(call.contactName, call.company);
                }}>
                
                  <AvatarImage src={call.avatar} />
                  <AvatarFallback className="text-[11px]">
                    {call.contactName.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <p
                    className="text-[13px] font-medium truncate hover:underline cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenContactCard(call.contactName, call.company);
                    }}>
                    
                      {call.contactName}
                    </p>
                    <span className="text-[12px] text-muted-foreground whitespace-nowrap ml-2">
                      {call.timeAgo}
                    </span>
                  </div>

                  <p className="text-[12px] text-muted-foreground truncate mb-2">
                    {call.company}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-[12px]">
                      {call.direction === 'incoming' &&
                    <PhoneIncoming
                      className="h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5} />

                    }
                      {call.direction === 'outgoing' &&
                    <PhoneOutgoing
                      className="h-3.5 w-3.5 text-muted-foreground"
                      strokeWidth={1.5} />

                    }
                      {call.direction === 'missed' &&
                    <PhoneMissed
                      className="h-3.5 w-3.5 text-foreground"
                      strokeWidth={1.5} />

                    }
                      <span className="text-muted-foreground font-mono">
                        {call.duration}
                      </span>
                    </div>

                    {call.hasInsights &&
                  <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                        <Sparkles className="h-3 w-3" strokeWidth={1.5} /> AI
                      </div>
                  }
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>);

}