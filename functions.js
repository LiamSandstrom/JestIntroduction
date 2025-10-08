export function capitalize(s) {
  return s.at(0).toUpperCase() + s.slice(1);
}

export function reverseString(s) {
  return [...s].reverse().join("");
}

export class Calculator {
  add(a, b) {
    return a + b;
  }
  subtract(a, b) {
    return a - b;
  }
  multiply(a, b) {
    return a * b;
  }
  divide(a, b) {
    return a / b;
  }
}
