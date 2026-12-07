import { Menu } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, matchPath, NavLink, useLocation } from 'react-router';
import type { AreaItem } from '@/app/router/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface AreaNavigationProps {
  title: string;
  sections: readonly AreaItem[];
  secondary?: readonly AreaItem[];
  identity?: ReactNode;
}

function SectionLinks({
  title,
  items,
  mobile = false,
}: {
  title: string;
  items: readonly AreaItem[];
  mobile: boolean;
}) {
  const { pathname } = useLocation();
  return (
    <nav aria-label={title}>
      <ul className="space-y-1">
        {items.map((item) => {
          const { label, Icon } = item;
          const labelWithIcon = (
            <>
              <Icon size={18} aria-hidden="true" />
              {label}
            </>
          );
          const link =
            'to' in item ? (
              item.activeOn && matchPath(item.activeOn, pathname) ? (
                <Link to={item.to} aria-current="location" className="nav-link w-full gap-3">
                  {labelWithIcon}
                </Link>
              ) : (
                <NavLink to={item.to} end={item.end} className="nav-link w-full gap-3">
                  {labelWithIcon}
                </NavLink>
              )
            ) : null;
          return (
            <li key={label}>
              {link ? (
                mobile ? (
                  <SheetClose asChild>{link}</SheetClose>
                ) : (
                  link
                )
              ) : (
                'reason' in item && (
                  <div className="px-3 py-2 text-sm text-muted">
                    <span className="flex items-center gap-3" aria-disabled="true">
                      {labelWithIcon}
                    </span>
                    <p className="mt-1 pl-[1.875rem] text-xs">{item.reason}</p>
                  </div>
                )
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function NavigationContent({
  title,
  sections,
  secondary,
  identity,
  mobile,
}: AreaNavigationProps & { mobile: boolean }) {
  return (
    <>
      {identity}
      <SectionLinks title={title} items={sections} mobile={mobile} />
      {secondary && secondary.length > 0 && (
        <div className="mt-3 border-t border-border pt-3">
          <SectionLinks title="Área de gestión" items={secondary} mobile={mobile} />
        </div>
      )}
    </>
  );
}

export function AreaNavigation(props: AreaNavigationProps) {
  return (
    <>
      <aside className="hidden self-start rounded-panel border border-border bg-surface p-3 lg:block">
        <NavigationContent {...props} mobile={false} />
      </aside>
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Menu size={18} aria-hidden="true" />
              {props.title}
            </Button>
          </SheetTrigger>
          <SheetContent title={props.title}>
            <NavigationContent {...props} mobile />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
