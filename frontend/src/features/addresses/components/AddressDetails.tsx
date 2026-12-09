import type { AddressFields } from '../types/address.types';

export function AddressDetails({
  address,
  showRecipient = true,
}: {
  address: Partial<AddressFields>;
  showRecipient?: boolean;
}) {
  const town = [address.postalCode, address.city].filter(Boolean).join(' ');
  const region = [address.province, address.country].filter(Boolean).join(', ');
  return (
    <address className="space-y-0.5 wrap-anywhere text-sm leading-relaxed text-muted not-italic">
      {showRecipient && address.recipientName && (
        <p className="font-semibold text-foreground">{address.recipientName}</p>
      )}
      {address.street && <p>{address.street}</p>}
      {town && <p>{town}</p>}
      {region && <p>{region}</p>}
      {address.phone && <p>{address.phone}</p>}
    </address>
  );
}
