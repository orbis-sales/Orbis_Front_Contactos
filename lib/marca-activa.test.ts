/**
 * El nombre de la marca en la cabecera sale de lo que identity dice de la marca
 * del token, no de buscarla entre las marcas de la persona: el equipo de Eliot
 * entra a marcas de clientes que no son suyas, y ahí la búsqueda caía en su
 * primera marca y mostraba otro nombre.
 *
 *   npm test
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { nombreDeLaMarca } from './marca-activa.ts';

describe('nombre de la marca activa', () => {
  it('es el nombre que identity da para la marca del token', async () => {
    assert.equal(await nombreDeLaMarca(async () => ({ name: 'Prueba plan adelantado' })), 'Prueba plan adelantado');
  });

  it('si identity no responde, no inventa un nombre', async () => {
    assert.equal(
      await nombreDeLaMarca(async () => {
        throw new Error('identity caído');
      }),
      '',
    );
  });

  it('una respuesta sin nombre, o con un nombre que no es texto, no inventa uno', async () => {
    assert.equal(await nombreDeLaMarca(async () => ({})), '');
    assert.equal(await nombreDeLaMarca(async () => ({ name: 42 })), '');
    assert.equal(await nombreDeLaMarca(async () => ({ name: null })), '');
  });
});
