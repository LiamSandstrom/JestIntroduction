import { capitalize } from "./functions.js";
import { reverseString } from "./functions.js";
import { Calculator } from "./functions.js";

test("capitalize exists", () => {
  expect(capitalize).toBeDefined();
});

describe("Capitalize function", () => {
  test.each([
    { input: "happy", expected: "Happy" },
    { input: "dance", expected: "Dance" },
    { input: "Spring", expected: "Spring" },
  ])("capitalizes '$input' to '$expected'", ({ input, expected }) => {
    const result = capitalize(input);
    expect(result).toBe(expected);
  });
});

test("reverseString exists", () => {
  expect(reverseString).toBeDefined();
});

describe("reverseString function", () => {
  test.each([
    { input: "Hello", expected: "olleH" },
    { input: "boy", expected: "yob" },
    { input: "ELLE", expected: "ELLE" },
  ])("reverse $input should be $expected", ({ input, expected }) => {
    const result = reverseString(input);
    expect(result).toBe(expected);
  });
});

test("calculator exists", () => {
  const calculator = new Calculator();
  expect(calculator).toBeDefined();
});

describe("calculator", () => {
  let calculator;
  beforeEach(() => {
    calculator = new Calculator();
  });
  test("add method exists", () => {
    expect(calculator.add).toBeDefined();
  });
  test("subtract method exists", () => {
    expect(calculator.subtract).toBeDefined();
  });
  test("divide method exists", () => {
    expect(calculator.divide).toBeDefined();
  });
  test("multiply method exists", () => {
    expect(calculator.multiply).toBeDefined();
  });
});
