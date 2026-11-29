'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const inbox = 'team.useforge.app@gmail.com';

export default function ContactPage() {
  const [draftRequested, setDraftRequested] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const message = form.elements.namedItem('message') as HTMLTextAreaElement;
    const body = message.value.trim();
    if (!body) {
      message.setCustomValidity('Write a message before opening your email draft.');
      message.reportValidity();
      return;
    }
    const topic = new FormData(form).get('topic');
    const subject = encodeURIComponent(`Forge feedback — ${topic}`);
    setDraftRequested(true);
    window.location.href = `mailto:${inbox}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight">Help & feedback</h1>
      <p className="mt-3 text-muted-foreground">Report a bug, suggest a feature, or ask the Forge team a question.</p>
      <form onSubmit={openDraft} onChange={() => setDraftRequested(false)} className="mt-7 space-y-5 rounded-xl border bg-card p-5 sm:p-7">
        <div>
          <label htmlFor="topic" className="text-sm font-semibold">Topic</label>
          <select id="topic" name="topic" className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option>General feedback</option>
            <option>Bug report</option>
            <option>Feature request</option>
            <option>Support question</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="text-sm font-semibold">Your message</label>
          <Textarea id="message" name="message" required rows={6} className="mt-2" onInput={event => event.currentTarget.setCustomValidity('')} />
        </div>
        <p className="text-sm text-muted-foreground">Review and send the draft in your email app.</p>
        <Button type="submit"><Mail className="mr-2 h-4 w-4" aria-hidden="true" />Open email draft</Button>
        <p role="status" className="empty:hidden text-sm">{draftRequested && 'If your email app didn’t open, copy your message and email it to the address below.'}</p>
      </form>
      <a href={`mailto:${inbox}`} className="mt-5 inline-block text-sm underline underline-offset-4">{inbox}</a>
    </div>
  );
}
