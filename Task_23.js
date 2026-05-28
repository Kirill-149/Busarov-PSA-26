function maxOnesSequence(str) {
  let maxLen = 0;
  let currentLen = 0;

  for (const char of str) {
    if (char === '1') {
      currentLen++;
      if (currentLen > maxLen) maxLen = currentLen;
    } else {
      currentLen = 0;
    }
  }

  return maxLen;
}

console.log(maxOnesSequence('1000000111100011111010111101111111')); // 7
