import { useId, useState, type FormEvent } from 'react';
import { AccountFeedback } from '@/components/common/AccountFeedback';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { accountError, apiStatus, validationFields } from '@/services/api/accountError';
import { useUpdateProfileMutation } from '../api/usersApi';
import type { UserProfile } from '@/features/auth/types/auth.types';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameError = 'El nombre debe tener entre 2 y 255 caracteres.';
const emailError = 'Introduce un correo electrónico válido de hasta 254 caracteres.';
type Fields = { fullName: string; email: string };

export function ProfileForm({ profile, sessionId }: { profile: UserProfile; sessionId: number }) {
  const id = useId();
  const [draft, setDraft] = useState<Fields | null>(null);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [message, setMessage] = useState<{ error?: string; success?: string }>({});
  const [updateProfile, { isLoading }] = useUpdateProfileMutation({
    fixedCacheKey: 'profile:' + sessionId,
  });
  const original = { fullName: profile.fullName ?? '', email: profile.email };
  const fields = draft ?? original;
  const changedName = fields.fullName.trim() !== original.fullName;
  const changedEmail = fields.email.trim().toLowerCase() !== original.email.toLowerCase();
  const dirty = changedName || changedEmail;

  function change(field: keyof Fields, value: string) {
    setDraft({ ...fields, [field]: value });
    setErrors({ ...errors, [field]: undefined });
    setMessage({});
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || isLoading) return;
    const fullName = fields.fullName.trim();
    const email = fields.email.trim().toLowerCase();
    const fieldsError: Partial<Fields> = {};
    if (changedName && (fullName.length < 2 || fullName.length > 255))
      fieldsError.fullName = nameError;
    if (changedEmail && (!emailPattern.test(email) || email.length > 254))
      fieldsError.email = emailError;
    setErrors(fieldsError);
    setMessage({});
    if (Object.keys(fieldsError).length) return;

    try {
      await updateProfile({
        sessionId,
        changes: {
          ...(changedName ? { fullName } : {}),
          ...(changedEmail ? { email } : {}),
        },
      }).unwrap();
      setDraft(null);
      setMessage({ success: 'Los cambios del perfil se han guardado.' });
    } catch (error) {
      const invalid = validationFields(error);
      if (apiStatus(error) === 409 && changedEmail)
        fieldsError.email = 'Ya existe una cuenta con ese correo electrónico.';
      if (invalid.includes('email')) fieldsError.email = emailError;
      if (invalid.includes('fullName')) fieldsError.fullName = nameError;
      setErrors(fieldsError);
      setMessage({
        error: Object.keys(fieldsError).length
          ? 'Revisa los campos indicados.'
          : accountError(error, 'No se ha podido guardar el perfil.'),
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => void save(event)}
      className="space-y-5 rounded-panel border border-border bg-surface p-4 shadow-panel sm:p-6"
    >
      <h2 className="text-lg font-bold">Datos personales</h2>
      <fieldset disabled={isLoading} className="grid gap-4 md:grid-cols-2">
        {(
          [
            { field: 'fullName', label: 'Nombre completo', max: 255, autocomplete: 'name' },
            { field: 'email', label: 'Correo electrónico', max: 254, autocomplete: 'email' },
          ] as const
        ).map(({ field, label, max, autocomplete }) => (
          <div key={field} className="min-w-0 space-y-1">
            <label htmlFor={id + field} className="block text-sm font-medium">
              {label}
            </label>
            <Input
              id={id + field}
              name={field}
              type={field === 'email' ? 'email' : 'text'}
              autoComplete={autocomplete}
              maxLength={max}
              value={fields[field]}
              onChange={(event) => change(field, event.target.value)}
              aria-invalid={Boolean(errors[field])}
              aria-describedby={errors[field] ? id + field + '-error' : undefined}
            />
            {errors[field] && (
              <p id={id + field + '-error'} className="text-sm text-primary">
                {errors[field]}
              </p>
            )}
          </div>
        ))}
      </fieldset>
      <AccountFeedback {...message} />
      {dirty && !isLoading && <p className="text-sm text-muted">Tienes cambios sin guardar.</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={!dirty || isLoading}>
          {isLoading ? 'Guardando…' : 'Guardar cambios'}
        </Button>
        <Button
          variant="outline"
          disabled={!draft || isLoading}
          onClick={() => {
            setDraft(null);
            setErrors({});
            setMessage({});
          }}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
