import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Label from '@radix-ui/react-label';
import type { Activity } from '../types';

interface ActivityFormProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (activity: Omit<Activity, 'id'>) => void;
}

export function ActivityForm({ isOpen, onOpenChange, onAdd }: ActivityFormProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !time) return;

    const targetDate = new Date(`${date}T${time}`).toISOString();
    
    onAdd({
      title,
      targetDate
    });

    setTitle('');
    setDate('');
    setTime('');
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-content" aria-describedby="dialog-desc">
          <Dialog.Close asChild>
            <button className="modal-close" aria-label="Close">&times;</button>
          </Dialog.Close>
          <Dialog.Title className="modal-title">New Event</Dialog.Title>
          <p id="dialog-desc" className="sr-only">Add a new countdown event to your list.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <Label.Root htmlFor="title">Event Name</Label.Root>
              <input
                type="text"
                id="title"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Apple Keynote"
                required
                autoFocus
              />
            </div>
            <div className="form-group">
              <Label.Root htmlFor="date">Date</Label.Root>
              <input
                type="date"
                id="date"
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="form-group">
              <Label.Root htmlFor="time">Time</Label.Root>
              <input
                type="time"
                id="time"
                className="form-input"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-submit">
              Start Countdown
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
