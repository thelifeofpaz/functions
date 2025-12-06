const calculateTax = (amount) => {
  return amount * 0.10;
};

const convertToUpperCase = (text) => {
  return text.toUpperCase();
};

const findMaximum = (num1, num2) => {
  return Math.max(num1, num2);
};

const isPalindrome = (word) => {
  // Convert to lowercase for case-insensitive comparison
  const cleanWord = word.toLowerCase();
  // Reverse the string
  const reversedWord = cleanWord.split('').reverse().join('');
  // Check if the original and reversed strings are the same
  return cleanWord === reversedWord;
};

const calculateDiscountedPrice = (originalPrice, discountPercentage) => {
  const discountAmount = originalPrice * (discountPercentage / 100);
  return originalPrice - discountAmount;
};

// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };
