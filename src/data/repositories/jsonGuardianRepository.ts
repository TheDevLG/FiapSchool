import type { GuardianRepository } from '@/domain';
import { getGuardiansData } from '@/data/sources/guardiansDataSource';
import { mapGuardian } from '@/data/mappers/guardianMapper';

export function createJsonGuardianRepository(): GuardianRepository {
  return {
    async authenticate(cpf, password) {
      const match = getGuardiansData().find(
        guardian => guardian.cpf === cpf && guardian.senha === password,
      );
      return match ? mapGuardian(match) : null;
    },
  };
}
