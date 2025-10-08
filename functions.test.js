import { capitalize } from "./functions.js";
import { reverseString } from "./functions.js";
import { Calculator } from "./functions.js";
import { caesarCipher } from "./functions.js";
import { analyzeArray } from "./functions.js";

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

describe("add functionality", () => {
  test.each([
    { input1: 2, input2: 2, expected: 4 },
    { input1: -100, input2: 2, expected: -98 },
    { input1: -10, input2: -20, expected: -30 },
  ])(
    "add $input1 + $input2 to equal $expected",
    ({ input1, input2, expected }) => {
      const calculator = new Calculator();
      const result = calculator.add(input1, input2);
      expect(result).toBe(expected);
    }
  );
});

describe("subtract functionality", () => {
  test.each([
    { input1: 2, input2: 2, expected: 0 },
    { input1: -100, input2: 2, expected: -102 },
    { input1: -10, input2: -20, expected: 10 },
  ])(
    "subtract $input1 + $input2 to equal $expected",
    ({ input1, input2, expected }) => {
      const calculator = new Calculator();
      const result = calculator.subtract(input1, input2);
      expect(result).toBe(expected);
    }
  );
});

describe("divide functionality", () => {
  test.each([
    { input1: 5, input2: 2, expected: 2.5 },
    { input1: 2, input2: 2, expected: 1 },
    { input1: -100, input2: 2, expected: -50 },
    { input1: -10, input2: -2, expected: 5 },
  ])(
    "divide $input1 + $input2 to equal $expected",
    ({ input1, input2, expected }) => {
      const calculator = new Calculator();
      const result = calculator.divide(input1, input2);
      expect(result).toBe(expected);
    }
  );
});

describe("multiply functionality", () => {
  test.each([
    { input1: 5, input2: 2, expected: 10 },
    { input1: 2, input2: 2, expected: 4 },
    { input1: -100, input2: 2, expected: -200 },
    { input1: -10, input2: -2, expected: 20 },
  ])(
    "divide $input1 + $input2 to equal $expected",
    ({ input1, input2, expected }) => {
      const calculator = new Calculator();
      const result = calculator.multiply(input1, input2);
      expect(result).toBe(expected);
    }
  );
});

test("Caesar cipher exists", () => {
  expect(caesarCipher).toBeDefined();
});

describe("Caesar cipher functionality", () => {
  test.each([
    { input: "abc", shiftFactor: 2, expected: "cde" },
    { input: "aBc", shiftFactor: -100, expected: "eFg" },
    { input: "LONDON", shiftFactor: 2, expected: "NQPFQP" },
    { input: "154", shiftFactor: 10, expected: "154" },
    { input: "1w.4,A}", shiftFactor: 15, expected: "1l.4,P}" },
  ])(
    "Caesar cipher $input with shiftFactor $shiftFactor to equal $expected",
    ({ input, shiftFactor, expected }) => {
      const result = caesarCipher(input, shiftFactor);
      expect(result).toBe(expected);
    }
  );
});

test("analyzeArray exists", () => {
  expect(analyzeArray).toBeDefined();
});

describe("analyzeArray functionality", () => {
  test.each([
    {
      input: [1, 8, 3, 4, 2, 6],
      expected: { average: 4, min: 1, max: 8, length: 6 },
    },
    {
      input: [0, -5, 5, 100, -200],
      expected: { average: -20, min: -200, max: 100, length: 5 },
    },
    {
      input: [],
      expected: { average: null, min: null, max: null, length: 0 },
    },
  ])(
    "\nInput array => $input \nExpected => $expected",
    ({ input, expected }) => {
      const result = analyzeArray(input);
      expect(result).toEqual(expected);
    }
  );
});
