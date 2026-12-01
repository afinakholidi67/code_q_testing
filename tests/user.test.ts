import { describe, expect, it } from "vitest";
import { createUser, isValidEmail } from "../src/assets/user";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

const validInput = {
  avatar: "image.jpeg",
  email: "example@example.com",
  name: "example name",
};

describe("user related fns", () => {
  it("should return a well formed user", () => {
    const newUser = createUser(validInput);

    expect(newUser).toEqual({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });
  });

  it("check for object formatting", () => {
    const newUser = createUser(validInput);

    expect(newUser).toMatchObject({
      avatar: expect.any(String),
      email: expect.any(String),
      name: expect.any(String),
    });
    expect(Object.keys(newUser).sort()).toEqual(["avatar", "email", "name"]);
  });
});

describe("email validation", () => {
  it.each([
    ["example@example.com", "plain address"],
    ["first.last@sub.example.co.uk", "dots and subdomain"],
    ["user+tag@example.org", "plus tag"],
  ])("accepts %s (%s)", (email: string, _description: string) => {
    expect(isValidEmail(email)).toBe(true);
    expect(createUser({ ...validInput, email })).toMatchObject({ email });
  });

  it.each([
    ["", "empty string"],
    ["example.com", "no @"],
    ["@example.com", "no local part"],
    ["example@", "no domain"],
    ["example@example", "no TLD"],
    ["two@@example.com", "two @"],
    ["spaced out@example.com", "space in local part"],
    ["example@exa mple.com", "space in domain"],
  ])("rejects %s (%s)", (email: string, _description: string) => {
    expect(isValidEmail(email)).toBe(false);
  });

  it.each([
    ["example.com", "no @"],
    ["example@", "no domain"],
    ["", "empty string"],
  ])(
    `createUser throws "${ERROR_MESSAGES.emailError}" for %s (%s)`,
    (email: string, _description: string) => {
      expect(() => createUser({ ...validInput, email })).toThrow(
        ERROR_MESSAGES.emailError,
      );
    },
  );
});
