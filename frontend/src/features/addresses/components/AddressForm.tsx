import { useId, useState, type FormEvent } from 'react';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { accountError, validationFields } from '@/services/api/accountError';
import type { AddressFields, AddressInput, ShippingAddress } from '../types/address.types';

const fields = [
  { key: 'recipientName', label: 'Nombre del destinatario', min: 2, max: 150, auto: 'name' },
  { key: 'street', label: 'Calle y número', min: 3, max: 255, auto: 'street-address' },
  { key: 'city', label: 'Ciudad', min: 2, max: 100, auto: 'address-level2' },
  { key: 'postalCode', label: 'Código postal', min: 3, max: 20, auto: 'postal-code' },
  { key: 'province', label: 'Provincia o región', min: 2, max: 100, auto: 'address-level1' },
  { key: 'country', label: 'País', min: 2, max: 100, auto: 'country-name' },
  { key: 'phone', label: 'Teléfono', min: 7, max: 30, auto: 'tel' },
] as const;

const emptyAddress: AddressInput = {
  recipientName: '',
  street: '',
  city: '',
  postalCode: '',
  province: '',
  country: '',
  phone: '',
  isDefault: false,
};

export function AddressForm({
  address,
  busy,
  onSave,
  onCancel,
}: {
  address?: ShippingAddress;
  busy: boolean;
  onSave: (address: AddressInput) => Promise<void>;
  onCancel: () => void;
}) {
  const id = useId();
  const [values, setValues] = useState<AddressInput>(address ?? emptyAddress);
  const [errors, setErrors] = useState<Partial<Record<keyof AddressFields, string>>>({});
  const [feedback, setFeedback] = useState('');
  const changed =
    !address ||
    fields.some(({ key }) => values[key].trim() !== address[key]) ||
    values.isDefault !== address.isDefault;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !changed) return;
    const invalid: typeof errors = {};
    const payload = { ...emptyAddress, isDefault: values.isDefault };
    for (const { key, min, max } of fields) {
      payload[key] = values[key].trim();
      if (payload[key].length < min || payload[key].length > max)
        invalid[key] = 'Introduce entre ' + min + ' y ' + max + ' caracteres.';
    }
    setErrors(invalid);
    setFeedback('');
    if (Object.keys(invalid).length) return;

    try {
      await onSave(payload);
    } catch (error) {
      const badFields = validationFields(error);
      for (const { key, min, max } of fields) {
        if (badFields.includes(key))
          invalid[key] = 'Introduce entre ' + min + ' y ' + max + ' caracteres.';
      }
      setErrors(invalid);
      setFeedback(
        Object.keys(invalid).length
          ? 'Revisa los campos indicados.'
          : accountError(error, 'No se ha podido guardar la dirección.'),
      );
    }
  }

  return (
    <form noValidate onSubmit={(event) => void submit(event)} className="space-y-4">
      <fieldset disabled={busy} className="grid gap-3 sm:grid-cols-2">
        {fields.map(({ key, label, max, auto }) => (
          <div className="min-w-0 space-y-1" key={key}>
            <label htmlFor={id + key} className="block text-sm font-medium">
              {label}
            </label>
            <Input
              required
              id={id + key}
              name={key}
              type={key === 'phone' ? 'tel' : 'text'}
              autoComplete={'shipping ' + auto}
              maxLength={max}
              value={values[key]}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? id + key + '-error' : undefined}
              onChange={(event) => {
                setValues({ ...values, [key]: event.target.value });
                setErrors({ ...errors, [key]: undefined });
                setFeedback('');
              }}
            />
            {errors[key] && (
              <p id={id + key + '-error'} className="text-sm text-primary">
                {errors[key]}
              </p>
            )}
          </div>
        ))}
        <label className="flex min-h-10 items-center gap-2 text-sm font-medium sm:col-span-2">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            checked={values.isDefault === true}
            onChange={(event) => setValues({ ...values, isDefault: event.target.checked })}
          />
          Usar como dirección predeterminada
        </label>
      </fieldset>
      <AccountFeedback error={feedback} />
      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={busy} onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={busy || !changed}>
          {busy ? 'Guardando…' : 'Guardar dirección'}
        </Button>
      </div>
    </form>
  );
}
