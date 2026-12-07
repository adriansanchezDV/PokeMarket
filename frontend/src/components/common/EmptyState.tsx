export function EmptyState({ message }: { message: string }) {
  return (
    <p className="rounded-panel border border-border bg-surface p-6 text-center text-muted">
      {message}
    </p>
  );
}
