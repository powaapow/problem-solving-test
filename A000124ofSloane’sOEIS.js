function a000124(n) {
  return (n * n + n + 2) / 2;
}

//generate sequence dengan separator '-'
function generateSequence(input) {
  let result = [];
  for (let i = 0; i < input; i++) {
    result.push(a000124(i));
  }
  return result.join('-');
}

//test sample
console.log('Input: 7');
console.log('Output:', generateSequence(7));
