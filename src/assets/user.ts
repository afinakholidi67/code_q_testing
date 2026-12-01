import { ERROR_MESSAGES } from "./error-messages";

type User = {
  avatar: string;
  email: string;
  name: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return typeof email === "string" && EMAIL_PATTERN.test(email);
}

export function createUser(input: User): User {
  if (!isValidEmail(input.email)) {
    throw new Error(ERROR_MESSAGES.emailError);
  }
  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };
}
