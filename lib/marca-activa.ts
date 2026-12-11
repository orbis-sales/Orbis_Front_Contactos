/**
 * El nombre de la marca activa, tal como lo dice identity para la marca del
 * token. No se busca entre las marcas de la persona: el equipo de Eliot entra a
 * marcas de clientes que no son suyas, y ahí esa búsqueda no encontraba nada y
 * mostraba la primera marca propia.
 *
 * Sin respuesta o sin nombre devuelve vacío: mejor sin rótulo que uno ajeno.
 */
export async function nombreDeLaMarca(pedir: () => Promise<{ name?: unknown }>): Promise<string> {
  try {
    const marca = await pedir();
    return typeof marca.name === 'string' ? marca.name : '';
  } catch {
    return '';
  }
}
