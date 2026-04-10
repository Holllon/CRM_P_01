import React from 'react';
import {
  Contact,
  Briefcase,
  Wallet,
  ListTodo,
  ArrowUpRight,
  ArrowDownRight } from
'lucide-react';
import { Card, CardContent } from './ui/Card';
const kpis = [
{
  name: 'Total Contacts',
  value: '2,847',
  change: '+12.5%',
  trend: 'up',
  icon: Contact
},
{
  name: 'Active Deals',
  value: '64',
  change: '+8.2%',
  trend: 'up',
  icon: Briefcase
},
{
  name: 'Revenue This Month',
  value: '$128,430',
  change: '+23.1%',
  trend: 'up',
  icon: Wallet
},
{
  name: 'Tasks Due Today',
  value: '12',
  change: '-3',
  trend: 'down',
  icon: ListTodo
}];

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
      <Card 
        key={kpi.name}
        className="transition-all duration-300 hover:border-foreground/20 hover:shadow-md dark:hover:border-foreground/30 dark:hover:shadow-lg dark:hover:shadow-white/10 cursor-default"
      >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium text-muted-foreground">
                {kpi.name}
              </p>
              <kpi.icon
              className="h-4 w-4 text-muted-foreground"
              strokeWidth={1.5} />
            
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <p className="text-2xl font-semibold tracking-tight text-foreground">
                {kpi.value}
              </p>
              <span
              className={`flex items-center text-xs font-medium ${kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
              
                {kpi.trend === 'up' ?
              <ArrowUpRight className="h-3 w-3 mr-0.5" /> :

              <ArrowDownRight className="h-3 w-3 mr-0.5" />
              }
                {kpi.change}
              </span>
            </div>
            <p className="text-[12px] text-muted-foreground mt-1">
              {kpi.name === 'Tasks Due Today' ?
            'from yesterday' :
            'from last month'}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>);

}