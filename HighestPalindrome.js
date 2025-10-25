function highestPalindrome(s, k) {
  const n = s.length;
  const arr = s.split('');

  const result = makePalindrome(arr, 0, n - 1, k, []);

  if (result.k < 0) {
    return '-1';
  }

  const maxResult = maximizePalindrome(result.arr, 0, n - 1, result.k, result.changed);

  return maxResult.arr.join('');
}

//rekursif untuk membuat palindrome
function makePalindrome(arr, left, right, k, changed) {
  if (left >= right) {
    return { arr, k, changed };
  }

  if (arr[left] !== arr[right]) {
    if (k <= 0) {
      return { arr, k: -1, changed };
    }

    if (arr[left] > arr[right]) {
      arr[right] = arr[left];
    } else {
      arr[left] = arr[right];
    }

    const newChanged = [...changed, left, right];

    return makePalindrome(arr, left + 1, right - 1, k - 1, newChanged);
  }

  return makePalindrome(arr, left + 1, right - 1, k, changed);
}

//rekursif untuk memaksimalkan palindrome
function maximizePalindrome(arr, left, right, k, changed) {
  if (left >= right || k <= 0) {
    if (left === right && k > 0) {
      arr[left] = '9';
    }
    return { arr, k };
  }

  const leftChanged = isInArray(changed, left, 0);
  const rightChanged = isInArray(changed, right, 0);

  if (arr[left] !== '9') {
    if (!leftChanged && !rightChanged && k >= 2) {
      arr[left] = '9';
      arr[right] = '9';
      return maximizePalindrome(arr, left + 1, right - 1, k - 2, changed);
    } else if ((leftChanged || rightChanged) && k >= 1) {
      arr[left] = '9';
      arr[right] = '9';
      return maximizePalindrome(arr, left + 1, right - 1, k - 1, changed);
    }
  }

  return maximizePalindrome(arr, left + 1, right - 1, k, changed);
}

//fungsi untuk cek nilai ada di array atau tidak
function isInArray(arr, value, index) {
  if (index >= arr.length) {
    return false;
  }

  if (arr[index] === value) {
    return true;
  }

  return isInArray(arr, value, index + 1);
}

console.log('=== Highest Palindrome ===\n');

//sample 1
console.log('Sample 1:');
console.log("Input: string = '3943', k = 1");
const result1 = highestPalindrome('3943', 1);
console.log('Output:', result1);

console.log('\n---\n');

//sample 2
console.log('Sample 2:');
console.log("Input: string = '932239', k = 2");
const result2 = highestPalindrome('932239', 2);
console.log('Output:', result2);

console.log('\n---\n');

//sample 3
console.log('Sample 3 :');
console.log("Input: string = '12345', k = 1");
const result3 = highestPalindrome('12345', 1);
console.log('Output:', result3);

console.log('\n---\n');
