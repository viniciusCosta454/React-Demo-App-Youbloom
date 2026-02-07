export function isValidPhoneKE(value) {
  if (!value) return false;
  if (!value.startsWith("+254")) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 12;
}

export function isMockAllowed(value) {
  return value === "+254712345678";
}
