import type { Guardian, GuardianRepository } from '@/domain';
import { isValidCpf, normalizeCpf } from '@/shared/utils/cpf';

export async function authenticateGuardian(
  repository: GuardianRepository,
  cpf: string,
  password: string,
): Promise<Guardian | null> {
  if (!isValidCpf(cpf) || password.length === 0) {
    return null;
  }

  return repository.authenticate(normalizeCpf(cpf), password);
}
