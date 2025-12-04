import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateContactPayload } from '../src/domain/validators/contactValidator.js';
import { createContactMessageCommand } from '../src/application/commands/createContactMessageCommand.js';

class InMemoryContactRepository {
  constructor() {
    this.saved = null;
  }

  async create(entity) {
    this.saved = { ...entity, id: 1 };
    return this.saved;
  }
}

test('validateContactPayload sanitizes and enforces constraints', () => {
  const result = validateContactPayload({
    name: ' <Fabricio> ',
    email: 'USER@Example.com',
    message: 'Mensaje de prueba con contenido.'
  });

  assert.equal(result.name, 'Fabricio');
  assert.equal(result.email, 'user@example.com');
  assert.ok(result.createdAt instanceof Date);
});

test('validateContactPayload rejects invalid email and short message', () => {
  assert.throws(() => validateContactPayload({ name: 'A', email: 'bad', message: 'corto' }));
});

test('createContactMessageCommand delegates to repository and returns sanitized entity', async () => {
  const repo = new InMemoryContactRepository();
  const command = createContactMessageCommand(repo);

  const entity = await command({
    name: ' Fabricio Carmona ',
    email: 'fabricio@example.com',
    message: 'Construyamos algo genial juntos.'
  });

  assert.equal(repo.saved.name, 'Fabricio Carmona');
  assert.equal(entity.email, 'fabricio@example.com');
  assert.equal(entity.message, 'Construyamos algo genial juntos.');
});
