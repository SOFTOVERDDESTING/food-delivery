export function isValidRussianPhone(phone: string): boolean {
  // Remove all non-digit characters (including +)
  const digits = phone.replace(/[^0-9]/g, '');
  // Must be exactly 11 digits after cleaning
  if (digits.length !== 11) return false;
  // First digit should be 7 or 8
  const first = digits[0];
  if (first !== '7' && first !== '8') return false;
  return true;
}
