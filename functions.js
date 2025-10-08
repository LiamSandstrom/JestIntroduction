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

export function caesarCipher(str, shiftFactor) {
  let result = "";
  for (const char of str) {
    if (/[a-zA-Z]/.test(char)) {
      const asciiOffset = char.charCodeAt(0) >= 97 ? 97 : 65;
      const charCode = calcNewCharCode(char, asciiOffset, shiftFactor);
      result += String.fromCharCode(charCode);
    } else {
      result += char;
    }
  }

  return result;
}

function calcNewCharCode(str, asciiOffset, shiftFactor) {
  let charCode = str.charCodeAt(0) + shiftFactor - asciiOffset;

  charCode = charCode % 26;
  if (charCode < 0) charCode += 26;

  charCode += asciiOffset;
  return charCode;
}

export function analyzeArray(arr) {
  if (arr.length <= 0) {
    return {
      average: null,
      length: 0,
      max: null,
      min: null,
    };
  }

  const result = arr.reduce(
    (acc, curr) => {
      acc.average += curr;
      if (curr < acc.min) acc.min = curr;
      if (curr > acc.max) acc.max = curr;
      return acc;
    },
    { average: 0, min: Infinity, max: -Infinity }
  );

  result.length = arr.length;
  result.average = result.average / result.length;
  return result;
}
