/**
 * @param {number} n
 * @param {number[]} primes
 * @return {number}
 */
var nthSuperUglyNumber = function(n, primes) {
    let ugly = new Array(n).fill(1);

    let pointers = new Array(primes.length).fill(0);

    for (let i = 1; i < n; i++) {

        let min = Infinity;

        // Find minimum next ugly number
        for (let j = 0; j < primes.length; j++) {
            let value = primes[j] * ugly[pointers[j]];

            min = Math.min(min, value);
        }

        ugly[i] = min;

        // Update pointers
        for (let j = 0; j < primes.length; j++) {

            let value = primes[j] * ugly[pointers[j]];

            if (value === min) {
                pointers[j]++;
            }
        }
    }

    return ugly[n - 1];
};