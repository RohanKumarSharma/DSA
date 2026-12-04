/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function(chars) {
    let write = 0;
    let i = 0;

    while (i < chars.length) {
        let count = 0;
        let char = chars[i];

        // Same characters count karo
        while (i < chars.length && chars[i] === char) {
            count++;
            i++;
        }

        // Character store karo
        chars[write] = char;
        write++;

        // Agar count 1 se jyada hai
        if (count > 1) {
            let digits = String(count);

            for (let digit of digits) {
                chars[write] = digit;
                write++;
            }
        }
    }

    return write;
};