const CPF_DIGITS = 11;

export function normalizeCpf(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatCpf(value: string): string {
  const digits = normalizeCpf(value).slice(0, CPF_DIGITS);
  const first = digits.slice(0, 3);
  const second = digits.slice(3, 6);
  const third = digits.slice(6, 9);
  const check = digits.slice(9, 11);

  let masked = first;
  if (second) {
    masked += `.${second}`;
  }
  if (third) {
    masked += `.${third}`;
  }
  if (check) {
    masked += `-${check}`;
  }
  return masked;
}

export function isValidCpf(value: string): boolean {
  const digits = normalizeCpf(value);
  if (digits.length !== CPF_DIGITS) {
    return false;
  }
  // Sequences like "111.111.111-11" satisfy the checksum but are not valid CPFs.
  if (/^(\d)\1{10}$/.test(digits)) {
    return false;
  }

  const checkDigitFor = (length: number): number => {
    let sum = 0;
    for (let index = 0; index < length; index += 1) {
      sum += Number(digits.charAt(index)) * (length + 1 - index);
    }
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  return (
    checkDigitFor(9) === Number(digits.charAt(9)) &&
    checkDigitFor(10) === Number(digits.charAt(10))
  );
}
