/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function(nums) {
     let total = 0;

    // Array ka total sum nikalo
    for (let i = 0; i < nums.length; i++) {
        total += nums[i];
    }

    // Agar sum odd hai toh equal partition possible nahi
    if (total % 2 !== 0) {
        return false;
    }

    let target = total / 2;

    let dp = new Array(target + 1).fill(false);

    dp[0] = true;

    for (let num of nums) {
        for (let j = target; j >= num; j--) {
            dp[j] = dp[j] || dp[j - num];
        }
    }

    return dp[target];
};