import { createJsonGuardianRepository } from '@/data/repositories/jsonGuardianRepository';

import { authenticateGuardian } from './authenticateGuardian';

const repository = createJsonGuardianRepository();

describe('authenticateGuardian', () => {
  it('authenticates a valid masked CPF and password', async () => {
    const guardian = await authenticateGuardian(
      repository,
      '969.294.560-04',
      '123456',
    );
    expect(guardian?.firstName).toBe('Gustavo');
    expect(guardian?.students).toHaveLength(2);
  });

  it('authenticates with an unmasked CPF', async () => {
    const guardian = await authenticateGuardian(
      repository,
      '50879567007',
      '987654',
    );
    expect(guardian?.firstName).toBe('Adelaide');
  });

  it('rejects a wrong password', async () => {
    const guardian = await authenticateGuardian(
      repository,
      '96929456004',
      'wrong',
    );
    expect(guardian).toBeNull();
  });

  it('rejects an unknown CPF', async () => {
    const guardian = await authenticateGuardian(
      repository,
      '000.000.000-00',
      '123456',
    );
    expect(guardian).toBeNull();
  });

  it('rejects malformed input without a repository match', async () => {
    expect(await authenticateGuardian(repository, '123', '123456')).toBeNull();
    expect(
      await authenticateGuardian(repository, '96929456004', ''),
    ).toBeNull();
  });
});
