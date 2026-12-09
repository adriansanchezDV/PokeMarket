import { CheckCircle2 } from 'lucide-react';

export function AccountFeedback({ error, success }: { error?: string; success?: string }) {
  if (error)
    return (
      <p role="alert" className="rounded-control bg-primary-soft px-3 py-2 text-sm text-primary">
        {error}
      </p>
    );
  if (success)
    return (
      <p
        role="status"
        className="flex items-start gap-2 rounded-control bg-success-soft px-3 py-2 text-sm text-success-foreground"
      >
        <CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
        {success}
      </p>
    );
  return null;
}
