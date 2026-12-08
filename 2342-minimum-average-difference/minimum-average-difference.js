/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let n = nums.length;

    // Calculate total sum
    let totalSum = 0;

    for (let num of nums) {
        totalSum += num;
    }

    let leftSum = 0;
    let minDiff = Infinity;
    let answer = 0;

    for (let i = 0; i < n; i++) {

        // Left side sum
        leftSum += nums[i];

        // Left average
        let leftAvg = Math.floor(leftSum / (i + 1));

        // Right side sum
        let rightSum = totalSum - leftSum;

        // Right side count
        let rightCount = n - i - 1;

        // Right average
        let rightAvg = 0;

        if (rightCount > 0) {
            rightAvg = Math.floor(rightSum / rightCount);
        }

        // Absolute difference
        let diff = Math.abs(leftAvg - rightAvg);

        // Minimum difference check
        if (diff < minDiff) {
            minDiff = diff;
            answer = i;
        }
    }

    return answer;
};