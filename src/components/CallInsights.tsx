import React, { useState } from 'react';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Separator } from './ui/Separator';
import {
  CheckCircle2,
  Sparkles,
  Target,
  DollarSign,
  Clock,
  Users,
  MessageSquare,
  TrendingUp } from
'lucide-react';
export function CallInsights() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-foreground" strokeWidth={1.5} />
          <h3 className="text-[15px] font-medium">AI Extracted Insights</h3>
        </div>
        <Button
          variant={saved ? 'secondary' : 'default'}
          size="sm"
          onClick={() => setSaved(true)}
          className="h-8 text-[13px]">
          
          {saved ?
          <>
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Saved to Contact
            </> :

          'Save to Contact Card'
          }
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <TrendingUp className="h-4 w-4" strokeWidth={1.5} /> Sentiment
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-foreground"></span>
              <span className="font-medium text-[15px]">Positive</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <MessageSquare className="h-4 w-4" strokeWidth={1.5} /> Key Topics
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline" className="font-normal text-[12px]">
                Pricing
              </Badge>
              <Badge variant="outline" className="font-normal text-[12px]">
                Timeline
              </Badge>
              <Badge variant="outline" className="font-normal text-[12px]">
                Integration
              </Badge>
              <Badge variant="outline" className="font-normal text-[12px]">
                Support SLA
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2 text-[13px] font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} /> Action
              Items
            </div>
          </div>
          <div className="p-4 space-y-3">
            {[
            'Send revised proposal by Friday',
            'Schedule technical demo with CTO',
            'Share case studies for logistics industry'].
            map((item, i) =>
            <div key={i} className="flex items-start gap-3">
                <div className="mt-0.5 h-4 w-4 rounded border border-border flex-shrink-0" />
                <span className="text-[13px]">{item}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <Target className="h-4 w-4" strokeWidth={1.5} /> Pain Points
            </div>
            <ul className="space-y-1.5 text-[13px] list-disc list-inside text-foreground/90">
              <li>Current tool lacks API integration</li>
              <li>Onboarding took too long with previous vendor</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <DollarSign className="h-4 w-4" strokeWidth={1.5} /> Budget
            </div>
            <p className="text-[13px] font-medium font-mono">
              $80,000 - $120,000 annual
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <Clock className="h-4 w-4" strokeWidth={1.5} /> Decision Timeline
            </div>
            <p className="text-[13px] font-medium">Q1 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <Users className="h-4 w-4" strokeWidth={1.5} /> Decision Makers
            </div>
            <ul className="space-y-1 text-[13px]">
              <li>
                <span className="font-medium">Mark Thompson</span> — CTO
              </li>
              <li>
                <span className="font-medium">Lisa Park</span> — VP Engineering
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-[13px] font-medium text-foreground">
              Next Steps
            </div>
            <p className="text-[13px] text-muted-foreground">
              Follow-up meeting scheduled for Oct 28
            </p>
          </div>
          <Button variant="outline" size="sm" className="h-8 text-[13px]">
            View Calendar
          </Button>
        </CardContent>
      </Card>
    </div>);

}