function isEqualArrays(a, b) {
  if (a.length !== b.length) return false;
  return a.every((item, i) => item === b[i]);
}

console.log(isEqualArrays([1, 2, 3], [1, 2, 3])); // true
console.log(isEqualArrays([1, 2, 3], [1, 2, 4])); // false
console.log(isEqualArrays([1, 2], [1, 2, 3]));    // false
