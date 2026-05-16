function getNumber(number) {
    let result = number.toString().split("").reverse().map(Number);
    return result;
}

console.log(getNumber(4815162342));