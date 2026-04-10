import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'./ui/Card';
import { Progress } from './ui/Progress';
const stages = [
{
  name: 'Lead',
  count: 24,
  total: 64
},
{
  name: 'Qualified',
  count: 18,
  total: 64
},
{
  name: 'Proposal',
  count: 12,
  total: 64
},
{
  name: 'Negotiation',
  count: 7,
  total: 64
},
{
  name: 'Closed Won',
  count: 3,
  total: 64
}];

export function PipelineSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline Summary</CardTitle>
        <CardDescription>Active deals by stage</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {stages.map((stage, i) =>
        <div key={stage.name} className="space-y-2 p-2 -m-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{stage.name}</span>
              <span className="text-muted-foreground text-[13px]">
                {stage.count} deals
              </span>
            </div>
            <Progress
            value={stage.count / stage.total * 100}
            className="h-1.5"
            indicatorClassName="bg-foreground"
            style={{
              opacity: 1 - i * 0.15
            }} />
          
          </div>
        )}
      </CardContent>
    </Card>);

}