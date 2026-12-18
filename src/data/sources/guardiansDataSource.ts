import type { ResponsavelDto } from '@/data/dto/responsaveisDto';

import rawData from './responsaveis.json';

export function getGuardiansData(): ResponsavelDto[] {
  return rawData as unknown as ResponsavelDto[];
}
