import { formatCpf, isValidCpf, normalizeCpf } from './cpf';

describe('normalizeCpf', () => {
  it('removes mask characters', () => {
    expect(normalizeCpf('969.294.560-04')).toBe('96929456004');
  });

  it('keeps already-normalised digits', () => {
    expect(normalizeCpf('96929456004')).toBe('96929456004');
  });

  it('strips spaces and letters', () => {
    expect(normalizeCpf(' 123 abc 456 ')).toBe('123456');
  });
});

describe('formatCpf', () => {
  it('masks progressively as digits are typed', () => {
    expect(formatCpf('9')).toBe('9');
    expect(formatCpf('9692')).toBe('969.2');
    expect(formatCpf('969294560')).toBe('969.294.560');
    expect(formatCpf('96929456004')).toBe('969.294.560-04');
  });

  it('ignores extra digits and re-masks an already-masked value', () => {
    expect(formatCpf('969.294.560-04999')).toBe('969.294.560-04');
  });
});

describe('isValidCpf', () => {
  it('accepts valid CPFs (masked or not)', () => {
    expect(isValidCpf('969.294.560-04')).toBe(true);
    expect(isValidCpf('50879567007')).toBe(true);
  });

  it('rejects an incomplete CPF', () => {
    expect(isValidCpf('969.294')).toBe(false);
  });

  it('rejects a wrong check digit', () => {
    expect(isValidCpf('96929456005')).toBe(false);
  });

  it('rejects repeated-digit sequences', () => {
    expect(isValidCpf('111.111.111-11')).toBe(false);
  });
});
