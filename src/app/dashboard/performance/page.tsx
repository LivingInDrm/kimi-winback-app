'use client';

import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { useState } from 'react';

interface Perf {
  id: string;
  weekLabel: string;
  revenue: number;
  customers: number;
  inquiries: number;
  tasksDone: number;
}

export default function PerformancePage() {
  const queryClient = useQueryClient();
  const [newOpen, setNewOpen] = useState(false);
  const [form, setForm] = useState({
    weekLabel: '',
    revenue: '',
    customers: '',
    inquiries: '',
    tasksDone: ''
  });

  const { data: data = [] } = useQuery<Perf[]>({
    queryKey: ['performance'],
    queryFn: async () => {
      const res = await fetch('/api/performance');
      if (!res.ok) throw new Error('Failed');
      return res.json();
    }
  });

  const create = useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const res = await fetch('/api/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['performance'] });
      setNewOpen(false);
      setForm({ weekLabel: '', revenue: '', customers: '', inquiries: '', tasksDone: '' });
      toast('Performance record added');
    }
  });

  return (
    <PageContainer>
      <div className='space-y-6'>
        <div className='flex items-center justify-between'>
          <h2 className='text-2xl font-bold tracking-tight'>Weekly Performance</h2>
          <div className='flex items-center gap-2'>
            {newOpen ? (
              <div className='flex flex-wrap items-center gap-2'>
                <Input
                  placeholder='Week label'
                  className='w-32'
                  value={form.weekLabel}
                  onChange={(e) => setForm({ ...form, weekLabel: e.target.value })}
                />
                <Input
                  placeholder='Revenue'
                  type='number'
                  className='w-28'
                  value={form.revenue}
                  onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                />
                <Input
                  placeholder='Customers'
                  type='number'
                  className='w-28'
                  value={form.customers}
                  onChange={(e) => setForm({ ...form, customers: e.target.value })}
                />
                <Input
                  placeholder='Inquiries'
                  type='number'
                  className='w-28'
                  value={form.inquiries}
                  onChange={(e) => setForm({ ...form, inquiries: e.target.value })}
                />
                <Input
                  placeholder='Tasks'
                  type='number'
                  className='w-24'
                  value={form.tasksDone}
                  onChange={(e) => setForm({ ...form, tasksDone: e.target.value })}
                />
                <Button
                  size='sm'
                  onClick={() =>
                    create.mutate({
                      weekLabel: form.weekLabel,
                      revenue: Number(form.revenue) || 0,
                      customers: Number(form.customers) || 0,
                      inquiries: Number(form.inquiries) || 0,
                      tasksDone: Number(form.tasksDone) || 0
                    })
                  }
                  disabled={create.isPending}
                >
                  Save
                </Button>
                <Button size='sm' variant='ghost' onClick={() => setNewOpen(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button size='sm' onClick={() => setNewOpen(true)}>
                Add Week
              </Button>
            )}
          </div>
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Card>
            <CardHeader>
              <CardTitle>Revenue</CardTitle>
              <CardDescription>Revenue per week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='h-72'>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='weekLabel' />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey='revenue' fill='var(--primary)' radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>New Customers</CardTitle>
              <CardDescription>Customer acquisition per week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='h-72'>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='weekLabel' />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type='monotone'
                      dataKey='customers'
                      stroke='var(--primary)'
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inquiries vs Tasks Done</CardTitle>
              <CardDescription>Compare workload to completion</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='h-72'>
                <ResponsiveContainer width='100%' height='100%'>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='weekLabel' />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey='inquiries' fill='var(--muted-foreground)' radius={[4, 4, 0, 0]} />
                    <Bar dataKey='tasksDone' fill='var(--primary)' radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
              <CardDescription>All metrics combined</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='h-72'>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='weekLabel' />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type='monotone'
                      dataKey='revenue'
                      stroke='var(--primary)'
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type='monotone'
                      dataKey='customers'
                      stroke='var(--muted-foreground)'
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type='monotone'
                      dataKey='tasksDone'
                      stroke='var(--destructive)'
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
