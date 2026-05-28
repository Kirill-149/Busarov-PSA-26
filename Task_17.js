function isEqualObj(a, b) {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) return false;

  return keysA.every(key => {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;

    const valA = a[key];
    const valB = b[key];

    if (typeof valA === 'object' && valA !== null &&
        typeof valB === 'object' && valB !== null) {
      return isEqualObj(valA, valB);
    }

    return valA === valB;
  });
}

console.log(isEqualObj({ a: 1, b: 2 }, { a: 1, b: 2 }));         // true
console.log(isEqualObj({ a: 1, b: 2 }, { a: 1, b: 3 }));         // false
console.log(isEqualObj({ a: { x: 1 } }, { a: { x: 1 } }));       // true
console.log(isEqualObj({ a: { x: 1 } }, { a: { x: 2 } }));       // false
