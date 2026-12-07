import type { ReactNode } from 'react';
import { Construction } from 'lucide-react';
import { Breadcrumbs } from './Breadcrumbs';

export function PageIntro({
  title,
  description,
  parent,
  action,
}: {
  title: string;
  description: string;
  parent?: { label: string; to: string };
  action?: ReactNode;
}) {
  return (
    <div>
      <Breadcrumbs items={[...(parent ? [parent] : []), { label: title }]} />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1>{title}</h1>
          <p className="mt-2 text-sm text-muted sm:text-base">{description}</p>
        </div>
        {action}
      </div>
    </div>
  );
}

export function PreviewPanel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0 space-y-3 rounded-panel border border-border bg-surface p-4 sm:p-5">
      <h2 className="text-base font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export function IntegrationNotice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-control bg-muted-surface p-3 text-sm text-muted">
      <Construction className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-medium text-foreground">Integración pendiente</p>
        <p className="mt-1">{children}</p>
      </div>
    </div>
  );
}
