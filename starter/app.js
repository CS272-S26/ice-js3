console.log("Hello world!");

/**
 * Grabs the numbers and operations from document, performs the calculation,
 * and alerts the user of the result. If any of the inputs are empty, it will
 * alert the user to complete the form instead.
 */
function calculate() {
    const n1 = getNum1();
    const n2 = getNum2();
    const op = getOperation();
    
    if (n1 === null || n2 === null) {
        alert("Please complete the missing number(s)!");
    } else {
        let result;
        if (op === "Add") {
            result = n1 + n2;
        } else if (op === "Subtract") {
            result = n1 - n2;
        } else if (op === "Multiply") {
            result = n1 * n2;
        } else if (op === "Divide") {
            result = n1 / n2;
        } else {
            result = 0; // This should never happen!
        }
        alert(`The answer is ${result}`);
    }
}

/**
 * Returns the result of x and y based on the operation
 * @param {number} x The first operand
 * @param {number} y The second operand
 * @param {string} operation The operator
 * @returns {number} the result
 */
function getResult(x, y, operation) {
    
}
