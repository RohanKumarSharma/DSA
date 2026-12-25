/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function(columnNumber) {
     let result = "";

    while (columnNumber > 0) {
        columnNumber--;

        let rem = columnNumber % 26;

        let char = String.fromCharCode(65 + rem);

        result = char + result;

        columnNumber = Math.floor(columnNumber / 26);
    }

    return result;
};