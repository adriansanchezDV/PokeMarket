export function apiStatus(error: unknown) {
  return error && typeof error === 'object' && 'status' in error ? error.status : undefined;
}

function errorBody(error: unknown) {
  if (!error || typeof error !== 'object' || !('data' in error)) return;
  if (typeof error.data === 'object' && error.data !== null) return error.data;
}

export function validationFields(error: unknown): string[] {
  const data = errorBody(error);
  if (!data || !('details' in data) || !Array.isArray(data.details)) return [];
  return data.details.flatMap((detail: unknown) =>
    detail && typeof detail === 'object' && 'field' in detail && typeof detail.field === 'string'
      ? [detail.field]
      : [],
  );
}

export function accountError(error: unknown, fallback: string) {
  const status = apiStatus(error);
  const data = errorBody(error);
  const code =
    data && 'error' in data ? data.error : data && 'message' in data ? data.message : undefined;
  if (code === 'User account is banned') return 'Tu cuenta está bloqueada.';
  if (status === 401) return 'Tu sesión ha caducado. Inicia sesión de nuevo.';
  if (status === 403) return 'No tienes permiso para realizar esta operación.';
  if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR')
    return 'No se ha podido conectar con el servidor. Vuelve a intentarlo.';
  if (status === 400) return 'Revisa los datos introducidos.';
  if (status === 404) return 'Este recurso ya no está disponible.';
  if (status === 409)
    return 'Los datos han cambiado o ya existe un registro equivalente. Actualiza la página y vuelve a intentarlo.';
  return fallback;
}
