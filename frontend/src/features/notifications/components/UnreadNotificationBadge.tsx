export function UnreadNotificationBadge({ count }: { count?: number }) {
  if (!count || count < 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute -top-2 -right-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-0.5 text-[0.625rem] font-bold text-primary-foreground"
    >
      {count > 99 ? '99+' : count}
    </span>
  );
}
