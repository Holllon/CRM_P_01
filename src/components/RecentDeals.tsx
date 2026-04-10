import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle } from
'./ui/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow } from
'./ui/Table';
import { Badge } from './ui/Badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/Avatar';
const deals = [
{
  id: '1',
  company: 'TechNova Solutions',
  value: '$45,000',
  stage: 'Negotiation',
  owner: {
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    initials: 'SJ'
  },
  closeDate: 'Oct 24, 2023'
},
{
  id: '2',
  company: 'Global Industries',
  value: '$120,000',
  stage: 'Proposal',
  owner: {
    name: 'Michael Chen',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    initials: 'MC'
  },
  closeDate: 'Nov 12, 2023'
},
{
  id: '3',
  company: 'Apex Dynamics',
  value: '$18,500',
  stage: 'Closed Won',
  owner: {
    name: 'Emma Davis',
    avatar: 'https://i.pravatar.cc/150?u=emma',
    initials: 'ED'
  },
  closeDate: 'Oct 15, 2023'
},
{
  id: '4',
  company: 'Quantum Logistics',
  value: '$85,000',
  stage: 'Qualified',
  owner: {
    name: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    initials: 'SJ'
  },
  closeDate: 'Dec 05, 2023'
},
{
  id: '5',
  company: 'Nexus Health',
  value: '$32,000',
  stage: 'Lead',
  owner: {
    name: 'David Wilson',
    avatar: 'https://i.pravatar.cc/150?u=david',
    initials: 'DW'
  },
  closeDate: 'Jan 18, 2024'
}];

export function RecentDeals() {
  return (
    <Card className="transition-all duration-300 hover:border-foreground/20 hover:shadow-md dark:hover:border-foreground/30 dark:hover:shadow-lg dark:hover:shadow-white/10 cursor-default">
      <CardHeader>
        <CardTitle>Recent Deals</CardTitle>
        <CardDescription>
          Latest active opportunities in the pipeline
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="text-right">Close Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deals.map((deal) =>
            <TableRow key={deal.id}>
                <TableCell className="font-medium">{deal.company}</TableCell>
                <TableCell className="font-mono text-[13px]">
                  {deal.value}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-normal">
                    {deal.stage}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                      src={deal.owner.avatar}
                      alt={deal.owner.name} />
                    
                      <AvatarFallback className="text-[10px]">
                        {deal.owner.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-[13px] text-muted-foreground">
                      {deal.owner.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground text-[13px]">
                  {deal.closeDate}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>);

}