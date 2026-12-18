import type { Guardian } from '@/domain/entities';

export type GuardianRepository = {
  // cpf must be normalised (digits only).
  authenticate(cpf: string, password: string): Promise<Guardian | null>;
};
