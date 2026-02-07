import { isMockAllowed, isValidPhoneKE } from "./validators";

test("phone validation and mock allowlist", () => {
  expect(isValidPhoneKE("")).toBe(false);
  expect(isValidPhoneKE("0712345678")).toBe(false);
  expect(isValidPhoneKE("+254712345678")).toBe(true);

  expect(isMockAllowed("+254700000000")).toBe(false);
  expect(isMockAllowed("+254712345678")).toBe(true);
});
