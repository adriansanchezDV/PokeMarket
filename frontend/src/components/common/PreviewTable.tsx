import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { IntegrationNotice, PreviewPanel } from './PreviewSection';

export function PreviewTable({
  title,
  columns,
  description,
  search,
  filter,
  action,
}: {
  title: string;
  columns: readonly string[];
  description: string;
  search?: string;
  filter?: string;
  action?: string;
}) {
  return (
    <PreviewPanel title={title}>
      <div className="flex flex-wrap items-end gap-3">
        {search && (
          <label className="min-w-0 flex-1 basis-48 space-y-1 text-sm font-medium">
            <span>{search}</span>
            <Input type="search" disabled />
          </label>
        )}
        {filter && (
          <label className="min-w-0 space-y-1 text-sm font-medium">
            <span className="block">{filter}</span>
            <select className="form-control max-w-full disabled:opacity-60" disabled>
              <option>Todos</option>
            </select>
          </label>
        )}
        {action && (
          <Button variant="outline" disabled>
            {action}
          </Button>
        )}
      </div>
      <IntegrationNotice>{description}</IntegrationNotice>
      <div className="overflow-x-auto rounded-control border border-border">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{title}</caption>
          <thead className="bg-muted-surface">
            <tr>
              {columns.map((column) => (
                <th scope="col" key={column} className="whitespace-nowrap px-4 py-3">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody />
        </table>
      </div>
    </PreviewPanel>
  );
}
