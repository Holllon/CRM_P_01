import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/Tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
import { Badge } from './ui/Badge';
import { ScrollArea } from './ui/ScrollArea';
import {
  PhoneIncoming,
  PhoneOutgoing,
  Sparkles,
  Mail,
  Phone,
  Building2,
  Briefcase } from
'lucide-react';
interface ContactCardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactName: string;
  company: string;
}
export function ContactCard({
  open,
  onOpenChange,
  contactName,
  company
}: ContactCardProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b border-border flex-shrink-0">
          <div className="flex items-start gap-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${contactName}`} />
              <AvatarFallback>
                {contactName.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1.5 flex-1">
              <DialogTitle className="text-xl tracking-tight">
                {contactName}
              </DialogTitle>
              <p className="text-[13px] text-muted-foreground font-medium">
                {company}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <Badge variant="outline" className="font-normal text-[12px]">
                  Decision Maker
                </Badge>
                <Badge variant="outline" className="font-normal text-[12px]">
                  Enterprise
                </Badge>
                <Badge variant="secondary" className="font-normal text-[12px]">
                  High Intent
                </Badge>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="insights" className="flex-1 flex flex-col min-h-0">
          <div className="px-6 border-b border-border flex-shrink-0">
            <TabsList className="bg-transparent h-10 p-0 space-x-6">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 h-10 text-[13px]">
                
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="calls"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 h-10 text-[13px]">
                
                Call History
              </TabsTrigger>
              <TabsTrigger
                value="insights"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none px-0 h-10 text-[13px] flex items-center gap-1.5">
                
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} /> AI
                Insights
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-6">
              <TabsContent value="overview" className="mt-0 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
                      Contact Details
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[13px]">
                        <Mail
                          className="h-4 w-4 text-muted-foreground"
                          strokeWidth={1.5} />
                        
                        <span>
                          {contactName.toLowerCase().replace(' ', '.')}@
                          {company.toLowerCase().replace(' ', '')}.com
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-[13px]">
                        <Phone
                          className="h-4 w-4 text-muted-foreground"
                          strokeWidth={1.5} />
                        
                        <span>+1 (555) 123-4567</span>
                      </div>
                      <div className="flex items-center gap-3 text-[13px]">
                        <Building2
                          className="h-4 w-4 text-muted-foreground"
                          strokeWidth={1.5} />
                        
                        <span>{company} HQ, San Francisco</span>
                      </div>
                      <div className="flex items-center gap-3 text-[13px]">
                        <Briefcase
                          className="h-4 w-4 text-muted-foreground"
                          strokeWidth={1.5} />
                        
                        <span>VP of Engineering</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
                      Active Deals
                    </h4>
                    <div className="p-4 rounded-md border border-border space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[13px] font-medium">
                          Enterprise Software License
                        </span>
                        <span className="text-[13px] font-medium font-mono">
                          $120,000
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[12px]">
                        <span className="text-muted-foreground">
                          Stage: Proposal
                        </span>
                        <span className="text-muted-foreground">
                          Close: Nov 15
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="calls" className="mt-0 space-y-3">
                {[1, 2, 3, 4].map((i) =>
                <div
                  key={i}
                  className="flex gap-3 p-4 rounded-md border border-border">
                  
                    <div className="mt-0.5">
                      {i % 2 === 0 ?
                    <PhoneIncoming
                      className="h-4 w-4 text-muted-foreground"
                      strokeWidth={1.5} /> :


                    <PhoneOutgoing
                      className="h-4 w-4 text-muted-foreground"
                      strokeWidth={1.5} />

                    }
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-[13px] font-medium">
                          Discovery Call & Demo
                        </h4>
                        <span className="text-[12px] text-muted-foreground">
                          Oct {20 - i}, 2023 · 45:00
                        </span>
                      </div>
                      <p className="text-[13px] text-muted-foreground">
                        Discussed API integration capabilities and pricing
                        tiers. Client requested a custom SLA proposal.
                      </p>
                      <div className="flex gap-2 pt-1">
                        <Badge
                        variant="secondary"
                        className="text-[11px] font-normal">
                        
                          <Sparkles
                          className="h-3 w-3 mr-1"
                          strokeWidth={1.5} />
                        {' '}
                          Insights Extracted
                        </Badge>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="insights" className="mt-0 space-y-6">
                <div className="bg-muted/50 border border-border rounded-md p-4 mb-6">
                  <h4 className="text-[13px] font-medium text-foreground mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" strokeWidth={1.5} />{' '}
                    Accumulated Intelligence
                  </h4>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">
                    Based on 4 recent conversations, {contactName} is highly
                    interested but concerned about implementation time. Budget
                    is approved up to $150k. The key blocker is getting sign-off
                    from the security team regarding data residency.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
                      Aggregated Pain Points
                    </h4>
                    <ul className="space-y-1.5 text-[13px] list-disc list-inside">
                      <li>Current system is too slow for their data volume</li>
                      <li>Lack of native integrations with their CRM</li>
                      <li>Poor support response times from current vendor</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
                      Pending Action Items
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 text-[13px]">
                        <div className="mt-0.5 h-4 w-4 rounded border border-border flex-shrink-0" />
                        <span>Send security compliance documentation</span>
                      </div>
                      <div className="flex items-start gap-2 text-[13px]">
                        <div className="mt-0.5 h-4 w-4 rounded border border-border flex-shrink-0" />
                        <span>
                          Schedule technical deep-dive with their engineering
                          lead
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
      </DialogContent>
    </Dialog>);

}