/**
 * @param {string} s
 * @return {boolean}
 */
var isNumber = function(s) {
    let numSeen = false;
    let dotSeen = false;
    let eSeen = false;
    let numAfterE = true;

    for (let i = 0; i < s.length; i++) {
        let ch = s[i];

        // Digit check
        if (ch >= '0' && ch <= '9') {
            numSeen = true;

            if (eSeen) {
                numAfterE = true;
            }
        }

        // Decimal point check
        else if (ch === '.') {
            if (dotSeen || eSeen) {
                return false;
            }

            dotSeen = true;
        }

        // Exponent check
        else if (ch === 'e' || ch === 'E') {
            if (eSeen || !numSeen) {
                return false;
            }

            eSeen = true;
            numAfterE = false;
        }

        // Sign check
        else if (ch === '+' || ch === '-') {
            if (i !== 0 && s[i - 1] !== 'e' && s[i - 1] !== 'E') {
                return false;
            }
        }

        // Any other character
        else {
            return false;
        }
    }

    return numSeen && numAfterE;
};