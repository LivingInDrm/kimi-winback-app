'use client';

import PageContainer from '@/components/layout/page-container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { toast } from 'sonner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function InquiriesPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const { data: inquiries = [] } = useQuery<Inquiry[]>({
    queryKey: ['inquiries'],
    queryFn: async () => {
      const res = await fetch('/api/inquiries');
      if (!res.ok) throw new Error('Failed to fetch');
      return res.json();
    }
  });

  const create = useMutation({
    mutationFn: async (body: typeof form) => {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      setOpen(false);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      toast('Inquiry created');
    }
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      setStatusOpen(false);
      toast('Status updated');
    }
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      toast('Inquiry deleted');
    }
  });

  return (
    <PageContainer>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <h2 className='text-2xl font-bold tracking-tight'>Customer Inquiries</h2>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Add Inquiry</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Inquiry</DialogTitle>
                <DialogDescription>Add a customer inquiry.</DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid gap-2'>
                  <Label>Name</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label>Email</Label>
                  <Input
                    type='email'
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label>Phone</Label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label>Subject</Label>
                  <Input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>
                <div className='grid gap-2'>
                  <Label>Message</Label>
                  <Input
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => create.mutate(form)} disabled={create.isPending}>
                  Save
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className='rounded-lg border'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className='text-right'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className='text-center text-muted-foreground'>
                    No inquiries yet
                  </TableCell>
                </TableRow>
              )}
              {inquiries.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className='font-medium'>{i.name}</TableCell>
                  <TableCell>{i.email}</TableCell>
                  <TableCell>{i.subject}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        i.status === 'resolved'
                          ? 'default'
                          : i.status === 'in_progress'
                            ? 'secondary'
                            : 'outline'
                      }
                    >
                      {i.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(i.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className='flex justify-end gap-2'>
                    <Dialog
                      open={statusOpen && selected?.id === i.id}
                      onOpenChange={(v) => {
                        setStatusOpen(v);
                        if (!v) setSelected(null);
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button
                          size='sm'
                          variant='outline'
                          onClick={() => {
                            setSelected(i);
                            setStatusOpen(true);
                          }}
                        >
                          Status
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Update Status</DialogTitle>
                        </DialogHeader>
                        <div className='py-4'>
                          <Select
                            value={selected?.status}
                            onValueChange={(v) => {
                              if (selected) updateStatus.mutate({ id: selected.id, status: v });
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='new'>New</SelectItem>
                              <SelectItem value='in_progress'>In Progress</SelectItem>
                              <SelectItem value='resolved'>Resolved</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <DialogFooter>
                          <Button variant='outline' onClick={() => setStatusOpen(false)}>
                            Close
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button
                      size='sm'
                      variant='ghost'
                      className='text-destructive'
                      onClick={() => remove.mutate(i.id)}
                      disabled={remove.isPending}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </PageContainer>
  );
}
