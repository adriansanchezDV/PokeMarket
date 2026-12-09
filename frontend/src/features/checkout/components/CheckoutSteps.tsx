import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const labels = ['Dirección', 'Revisión', 'Pago'] as const;

export function CheckoutSteps({ step, paid = false }: { step: 0 | 1 | 2; paid?: boolean }) {
  return (
    <nav aria-label="Etapas de compra">
      <ol className="grid grid-cols-3 gap-1 rounded-panel border border-border bg-surface p-2 sm:gap-3 sm:p-3">
        {labels.map((label, index) => {
          const complete = index < step || (index === 2 && paid);
          return (
            <li
              key={label}
              aria-current={index === step && !paid ? 'step' : undefined}
              className={cn(
                'flex min-w-0 items-center gap-1.5 rounded-control p-1.5 text-xs font-semibold sm:gap-2 sm:p-2 sm:text-sm',
                index === step && !paid ? 'bg-primary-soft text-primary' : 'text-muted',
              )}
            >
              <span
                className={cn(
                  'grid size-6 shrink-0 place-items-center rounded-full bg-muted-surface sm:size-7',
                  complete && 'bg-success-soft text-success-foreground',
                )}
                aria-hidden="true"
              >
                {complete ? <Check size={15} /> : index + 1}
              </span>
              <span>
                {label}
                {complete && <span className="sr-only"> completado</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
