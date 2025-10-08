import { capitalize } from "./functions.js";

test("capitalize exists", () => {
  expect(capitalize).toBeDefined();
});

describe("Capitalize function", () => {
  test.each([
    { input: "happy", expected: "Happy" },
    { input: "dance", expected: "Dance" },
    { input: "Spring", expected: "Spring" },
  ])("capitalizes '%s' to '%s'", ({ input, expected }) => {
    const result = capitalize(input);
    expect(result).toBe(expected);
  });
});
