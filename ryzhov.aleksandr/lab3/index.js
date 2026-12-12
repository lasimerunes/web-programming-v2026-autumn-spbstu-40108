function findLongestIncreasingSubsequence(arr) {
  let n = arr.length;
  let lis = Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    for (let prev = 0; prev < i; prev++) {
      if (arr[i] > arr[prev]) {
        lis[i] = Math.max(lis[i], lis[prev] + 1);
      }
    }
  }
  return Math.max.apply(null, lis);
}


let button = document.querySelector('#send-subsequence');
let input = document.querySelector('#input-subsequence');
let results = document.querySelector('#result');

button.addEventListener('click', function()  {
  console.log(input.value);
  console.log(input.value.split(" ").map(string => string*1));
  console.log(findLongestIncreasingSubsequence(input.value.split(" ").map(string => string*1)))
  results.textContent = "Длина наибольшей возрастающей подпоследовательности: " + findLongestIncreasingSubsequence(input.value);
})


// 0 1 2 3 4 5 6 7 8 1 2 3 4 5 2 3 1 31 2 3 1
