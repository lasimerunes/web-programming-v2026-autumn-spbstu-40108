function findLongestIncreasingSubsequence(arr) {
  let n = arr.length;
  let lis = Array(n).fill(1);

  for (let i = 0; i < n; i++) {
    for (let prev = 0; prev < i; prev++) {
      if (arr[i] > arr[prev]) {
        lis[i] = Math.max(lis[i], lis[prev] + 1);
      }
    }
  }
  return Math.max.apply(null, lis);
}




